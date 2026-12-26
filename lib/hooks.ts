"use client";

import { useEffect, useLayoutEffect, useState } from "react";

export const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

let lockCount = 0;

type LenisLike = { stop?: () => void; start?: () => void };

export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    lockCount += 1;
    if (lockCount === 1) {
      const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
      lenis?.stop?.();
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    }

    return () => {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) {
        const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
        lenis?.start?.();
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
      }
    };
  }, [locked]);
}
