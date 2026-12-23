import { useEffect, useRef, useState } from "react";
import useFetch from "@/hooks/useFetch";
import { openReveals } from "@/lib/revealGate";

// Intro loader (v1)
// 1. counter 000 -> 100, driven by real loading (fonts + images) and time
// 2. a stack of cards (real gallery photos) flies up and piles in the centre
// 3. the whole screen slides up like a mask, uncovering the page
//
// Same feed URL as the Hero, so useFetch shares the one request.
const FEED_URL = "https://api.unsplash.com/photos?page=1&per_page=30";

const EASE = "cubic-bezier(0.86, 0, 0.07, 1)"; // site ease
const CARD_EASE = "cubic-bezier(0.16, 1, 0.3, 1)"; // fast in, soft landing (like ref)

const CARD_COUNT = 9;
const CARD_STAGGER = 100; // ms between cards
const CARD_DURATION = 900; // ms per card flight
const CARD_HOLD = 350; // ms the finished stack stays before the exit
const MIN_COUNT_MS = 1400; // counter never finishes faster than this
const MAX_WAIT_MS = 6000; // never block the page longer than this
const EXIT_MS = 1200; // mask slide-up
const REVEAL_AT_MS = 350; // page animations start this long into the exit

const preload = (src) =>
    new Promise((resolve) => {
        const img = new Image();
        img.onload = img.onerror = () => (img.decode ? img.decode().catch(() => {}).then(resolve) : resolve());
        img.src = src;
    });

export default function Loader({ onDone }) {
    const [feed] = useFetch(FEED_URL);
    const images = Array.isArray(feed) ? feed : [];
    const cards = images.slice(0, CARD_COUNT);

    const [count, setCount] = useState(0);
    const [phase, setPhase] = useState("count"); // count -> cards -> exit
    const [cardsIn, setCardsIn] = useState(false);
    const [plusIn, setPlusIn] = useState(false);

    // loading progress 0..1 (read by the counter interval)
    const ready = useRef({ fonts: false, feed: false, cards: 0, gallery: 0, total: 0, cardTotal: 0 });
    const onDoneRef = useRef(onDone);
    useEffect(() => { onDoneRef.current = onDone; }, [onDone]);

    // random but stable tilt / offset per card
    const [poses] = useState(() =>
        Array.from({ length: CARD_COUNT }, () => ({
            fromRot: (Math.random() - 0.5) * 16,
            toRot: (Math.random() - 0.5) * 7,
            x: (Math.random() - 0.5) * 3, // vw
        }))
    );

    // Lock page while the loader is up, always start at the top
    useEffect(() => {
        if ("scrollRestoration" in history) history.scrollRestoration = "manual";
        window.scrollTo(0, 0);
        const raf = requestAnimationFrame(() => setPlusIn(true));
        return () => cancelAnimationFrame(raf);
    }, []);

    // Track what the page needs before it can animate smoothly
    useEffect(() => {
        document.fonts?.ready.then(() => { ready.current.fonts = true; });
    }, []);

    useEffect(() => {
        if (!images.length) return;
        ready.current.feed = true;
        ready.current.total = images.length;
        ready.current.cardTotal = Math.min(CARD_COUNT, images.length);
        const smalls = images.slice(0, CARD_COUNT).map((i) => i.urls.small);
        const regulars = images.map((i) => i.urls.regular);
        let alive = true;
        smalls.forEach((src) => preload(src).then(() => { if (alive) ready.current.cards++; }));
        // warm the cache for the gallery behind the loader
        regulars.forEach((src) => preload(src).then(() => { if (alive) ready.current.gallery++; }));
        return () => { alive = false; };
    }, [feed]); // eslint-disable-line react-hooks/exhaustive-deps

    // Counter: never faster than MIN_COUNT_MS, never slower than real loading
    // (capped by MAX_WAIT_MS). Moves in uneven jumps like the reference.
    useEffect(() => {
        if (phase !== "count") return;
        const start = performance.now();
        let value = 0;
        const id = setInterval(() => {
            const elapsed = performance.now() - start;
            const r = ready.current;
            const loaded =
                (r.fonts ? 0.15 : 0) +
                (r.feed ? 0.15 : 0) +
                0.35 * Math.min(1, r.cards / Math.max(1, r.cardTotal)) +
                0.35 * Math.min(1, r.gallery / Math.max(1, r.total));
            const timePct = Math.min(1, elapsed / MIN_COUNT_MS);
            const forced = elapsed > MAX_WAIT_MS;
            const target = Math.round(100 * (forced ? timePct : Math.min(timePct, loaded)));

            if (target > value) value = Math.min(target, value + Math.max(1, Math.round((target - value) * (0.35 + Math.random() * 0.45))));
            setCount(value);

            if (value >= 100) {
                clearInterval(id);
                // no feed (API down / rate limited) -> skip the cards
                setTimeout(() => setPhase(ready.current.cardTotal ? "cards" : "exit"), 150);
            }
        }, 110);
        return () => clearInterval(id);
    }, [phase]);

    // Cards fly in, then hold, then exit
    useEffect(() => {
        if (phase !== "cards") return;
        let raf2;
        const raf1 = requestAnimationFrame(() => { raf2 = requestAnimationFrame(() => setCardsIn(true)); });
        const total = CARD_STAGGER * (cards.length - 1) + CARD_DURATION + CARD_HOLD;
        const t = setTimeout(() => setPhase("exit"), total);
        return () => { cancelAnimationFrame(raf1); cancelAnimationFrame(raf2); clearTimeout(t); };
    }, [phase, cards.length]);

    // Exit: slide the whole loader up; start page reveals partway through
    useEffect(() => {
        if (phase !== "exit") return;
        const reveal = setTimeout(openReveals, REVEAL_AT_MS);
        const done = setTimeout(() => onDoneRef.current?.(), EXIT_MS + 50);
        return () => { clearTimeout(reveal); clearTimeout(done); };
    }, [phase]);

    const exiting = phase === "exit";

    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 z-[9999] overflow-hidden bg-(--bg) text-neutral-950 select-none"
            style={{
                transform: exiting ? "translateY(-100%)" : "translateY(0)",
                transition: `transform ${EXIT_MS}ms ${EASE}`,
                willChange: "transform",
            }}
        >
            {/* wordmark + counter */}
            <p className="absolute left-4 top-1/2 -translate-y-1/2 font-helvetica font-bold text-[13px] tracking-tighter uppercase">
                Obscura
            </p>
            <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-helvetica font-bold text-[13px] tracking-tighter tabular-nums">
                {String(count).padStart(3, "0")}
            </p>

            {/* plus marker, rises in */}
            <span
                className="absolute left-1/2 bottom-[16vh] -translate-x-1/2 text-[13px] leading-none text-neutral-500"
                style={{
                    transform: `translate(-50%, ${plusIn ? "0" : "12vh"})`,
                    transition: `transform 1s ${EASE}`,
                }}
            >
                +
            </span>

            {/* card stack */}
            {phase !== "count" &&
                cards.map((image, i) => {
                    const pose = poses[i];
                    return (
                        <img
                            key={image.id}
                            src={image.urls.small}
                            alt=""
                            draggable="false"
                            className="absolute left-1/2 top-1/2 h-[min(55vh,calc((100vw-11.5rem)*4/3))] aspect-[3/4] object-cover shadow-[0_10px_40px_-20px_rgba(0,0,0,0.35)]"
                            style={{
                                zIndex: i + 1,
                                transform: cardsIn
                                    ? `translate(calc(-50% + ${pose.x}vw), -50%) rotate(${pose.toRot}deg)`
                                    : `translate(calc(-50% + ${pose.x}vw), 60vh) rotate(${pose.fromRot}deg)`,
                                opacity: cardsIn ? 1 : 0.35,
                                transition: `transform ${CARD_DURATION}ms ${CARD_EASE} ${i * CARD_STAGGER}ms, opacity ${CARD_DURATION * 0.7}ms linear ${i * CARD_STAGGER}ms`,
                                willChange: "transform, opacity",
                            }}
                        />
                    );
                })}
        </div>
    );
}
