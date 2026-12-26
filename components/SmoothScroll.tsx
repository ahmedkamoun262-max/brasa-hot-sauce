"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.0,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });
    window.__lenis = lenis;

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(500, 33);

    let refreshRaf = 0;
    const scheduleRefresh = () => {
      window.cancelAnimationFrame(refreshRaf);
      refreshRaf = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    window.addEventListener("load", scheduleRefresh, { once: true });
    const refreshTimer = window.setTimeout(scheduleRefresh, 900);

    return () => {
      window.removeEventListener("load", scheduleRefresh);
      window.clearTimeout(refreshTimer);
      window.cancelAnimationFrame(refreshRaf);
      lenis.off("scroll", onScroll);
      gsap.ticker.remove(raf);
      delete window.__lenis;
      lenis.destroy();
    };
  }, []);

  return null;
}
