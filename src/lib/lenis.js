// Shared Lenis instance, so components can scroll through Lenis instead of
// the native APIs (native smooth scrolling fights with Lenis and gets undone).
let instance = null;

export const setLenis = (lenis) => { instance = lenis; };

// target: number (px), element, or selector — same as lenis.scrollTo
export function scrollToTarget(target, options = {}) {
    if (instance) {
        instance.scrollTo(target, options);
        return;
    }
    // fallback without Lenis
    if (typeof target === "number") window.scrollTo({ top: target, behavior: options.immediate ? "instant" : "smooth" });
    else target?.scrollIntoView?.({ behavior: options.immediate ? "instant" : "smooth" });
}
