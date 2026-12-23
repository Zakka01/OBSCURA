// Holds every <Reveal> back until the intro loader has (mostly) left the
// screen, so the page animations play when you can actually see them.
let open = false;
const listeners = new Set();

export const isRevealOpen = () => open;

export function openReveals() {
    if (open) return;
    open = true;
    listeners.forEach((fn) => fn());
}

export function subscribeReveal(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
}
