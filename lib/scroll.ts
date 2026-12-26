export function scrollToTarget(target: string) {
  if (typeof window === "undefined") return;
  const el = document.querySelector<HTMLElement>(target);
  if (!el) return;

  const lenis = (window as unknown as { __lenis?: { scrollTo: (target: HTMLElement, opts?: Record<string, unknown>) => void } }).__lenis;
  if (lenis?.scrollTo) {
    lenis.scrollTo(el, { offset: 0, duration: 1.35 });
    return;
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}
