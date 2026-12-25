import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { isRevealOpen, subscribeReveal } from "@/lib/revealGate";

// Same curve as NextPortfolio: ease [0.86, 0.0, 0.07, 1.0]
const EASE = "cubic-bezier(0.86, 0, 0.07, 1)";
const FAR = "-100vmax"; // never clip sideways / above

const reducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Shared viewport watcher. IntersectionObserver can't be used here: it takes
// the element's own clip-path into account, so a fully-clipped (hidden)
// element never counts as visible. getBoundingClientRect ignores clip-path.
const pending = new Map(); // element -> { amount, reveal }
let frame = 0;

function check() {
    frame = 0;
    if (!isRevealOpen()) return; // intro loader still on screen
    const vh = window.innerHeight;
    for (const [el, { amount, reveal }] of pending) {
        const r = el.getBoundingClientRect();
        // no size yet (e.g. image still loading) -> wait, re-checked on load
        if (r.height === 0) continue;
        // far below the fold -> skip the (more expensive) style read
        if (r.top - r.height - 300 > vh) continue;
        // measure the resting position, not the hidden (translated) one
        const cs = getComputedStyle(el);
        const t = cs.transform;
        const dy =
            (t && t !== "none" ? new DOMMatrixReadOnly(t).m42 : 0) +
            (cs.position === "relative" ? parseFloat(cs.top) || 0 : 0);
        const top = r.top - dy;
        const bottom = r.bottom - dy;
        if (top + r.height * amount < vh * (amount === 0 ? 1 : 0.95) && bottom > 0) {
            pending.delete(el);
            reveal();
        }
    }
}

function schedule() {
    if (!frame && pending.size) frame = requestAnimationFrame(check);
}

if (typeof window !== "undefined") {
    // capture: also catches scrolling inside containers (e.g. the image popup)
    window.addEventListener("scroll", schedule, { capture: true, passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    // images loading shift the layout without any scroll
    window.addEventListener("load", schedule, { capture: true });
    // loader gone -> check everything that is already on screen
    subscribeReveal(schedule);
    // content swaps (skeleton -> images, route changes) move things into view
    // without any scroll event, so re-check whenever the page changes size
    if (typeof ResizeObserver !== "undefined") {
        const ro = new ResizeObserver(schedule);
        const watch = () => document.body && ro.observe(document.body);
        if (document.body) watch();
        else window.addEventListener("DOMContentLoaded", watch, { once: true });
    }
}

function useInViewOnce(ref, amount, manual) {
    const [inView, setInView] = useState(reducedMotion);

    useEffect(() => {
        const el = ref.current;
        if (!el || inView || manual) return;
        pending.set(el, { amount, reveal: () => setInView(true) });
        schedule();
        return () => pending.delete(el);
    }, [ref, amount, inView, manual]);

    return inView;
}

/**
 * Animation only — renders the element you pass via `as` with your own
 * className, no wrappers, no spacing. Inline styles are removed once done.
 *
 * variant "up"    : slides up from behind its own bottom edge (text)
 * variant "up-inline" : same, for inline <span>s (no display change)
 * variant "blur"  : fades in from a blur (images)
 * variant "fade"  : fades in while rising
 * variant "clip"  : wiped open from the bottom
 */
export default function Reveal({
    children,
    as: Tag = "div",
    variant = "up",
    delay = 0,
    duration = 1,
    bleed = "0.2em",
    blur = 16,
    amount = 0.15,
    ease = EASE,
    show,
    style,
    ...rest
}) {
    const ref = useRef(null);
    // `show` given -> the parent decides when to reveal (no scroll trigger)
    const manual = show !== undefined;
    const scrolledIn = useInViewOnce(ref, amount, manual);
    const gateOpen = useSyncExternalStore(subscribeReveal, isRevealOpen, () => true);
    const inView = manual ? (gateOpen && show) || reducedMotion() : scrolledIn;
    // already visible on first render (e.g. show={true}) -> nothing to animate
    const [done, setDone] = useState(inView);

    let anim = {};
    if (!done) {
        const t = (props) => props.map((p) => `${p} ${duration}s ${ease} ${delay}s`).join(", ");

        if (variant === "up-inline") {
            // For inline <span>s: moves with relative `top` instead of a
            // transform, so the span stays inline and its box (and any
            // mask-image on it) is exactly the same as without the animation.
            anim = {
                position: "relative",
                top: inView ? "0em" : `calc(0.2em + ${bleed})`,
                clipPath: inView
                    ? `inset(${FAR} ${FAR} -${bleed} ${FAR})`
                    : `inset(${FAR} ${FAR} calc(1.2em + ${bleed}) ${FAR})`,
                transition: t(["top", "clip-path"]),
            };
        } else if (variant === "up") {
            anim = {
                transform: inView ? "translateY(0)" : `translateY(calc(100% + ${bleed}))`,
                clipPath: inView
                    ? `inset(${FAR} ${FAR} -${bleed} ${FAR})`
                    : `inset(${FAR} ${FAR} calc(100% + ${bleed}) ${FAR})`,
                transition: t(["transform", "clip-path"]),
            };
        } else if (variant === "blur") {
            anim = {
                opacity: inView ? 1 : 0,
                filter: inView ? "blur(0px)" : `blur(${blur}px)`,
                transition: t(["opacity", "filter"]),
                willChange: "opacity, filter",
            };
        } else if (variant === "clip") {
            anim = {
                clipPath: inView ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                transition: t(["clip-path"]),
            };
        } else {
            anim = {
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(40px)",
                transition: t(["opacity", "transform"]),
                willChange: "opacity, transform",
            };
        }
    }

    return (
        <Tag
            ref={ref}
            style={{ ...style, ...anim }}
            onTransitionEnd={(e) => {
                if (inView && e.target === ref.current) setDone(true);
            }}
            {...rest}
        >
            {children}
        </Tag>
    );
}
