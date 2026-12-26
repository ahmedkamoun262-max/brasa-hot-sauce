"use client";

import dynamic from "next/dynamic";
import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCart } from "@/lib/cart";
import { heroPointer, heroVariant, useHeroVariant } from "@/lib/hero-store";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";
import { flavors, getFlavor } from "@/lib/products";
import { scrollToTarget } from "@/lib/scroll";
import CircularBadge from "./ui/CircularBadge";
import { ArrowDown, ArrowUpRight, FlameIcon, Sparkle } from "./ui/Icons";
import Magnetic from "./ui/Magnetic";

const HeroCanvas = dynamic(() => import("./three/HeroCanvas"), { ssr: false });

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const dragRef = useRef({ active: false, startX: 0, startDrag: 0 });

  const activeId = useHeroVariant();
  const flavor = getFlavor(activeId);
  const { addItem } = useCart();

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set("[data-hero-line]", { yPercent: 0, rotate: 0, opacity: 1 });
        gsap.set("[data-hero-reveal]", { y: 0, opacity: 1 });
        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom top",
          onUpdate: (self) => {
            heroPointer.scroll = self.progress;
          },
        });
        return;
      }

      const intro = gsap.timeline({ defaults: { ease: "power4.out" } });
      intro
        .fromTo(
          "[data-hero-line]",
          { yPercent: 114, rotate: 2.5 },
          { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.11 },
          0.12,
        )
        .fromTo(
          "[data-hero-reveal]",
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.07 },
          0.55,
        );

      gsap.to("[data-hero-copy]", {
        yPercent: 14,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => {
          heroPointer.scroll = self.progress;
        },
        onLeave: () => {
          heroPointer.scroll = 1;
        },
        onLeaveBack: () => {
          heroPointer.scroll = 0;
        },
      });
    }, section);

    return () => {
      ctx.revert();
      heroPointer.scroll = 0;
    };
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const target = event.target as Element | null;
    if (target?.closest("a, button, input, textarea, select, [data-no-drag]")) return;

    dragRef.current.active = true;
    dragRef.current.startX = event.clientX;
    dragRef.current.startDrag = heroPointer.drag;
    heroPointer.dragging = true;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is an enhancement; dragging still works without it.
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    heroPointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    heroPointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;

    if (dragRef.current.active) {
      heroPointer.drag =
        dragRef.current.startDrag + (event.clientX - dragRef.current.startX) * 0.0075;
    }
  };

  const endDrag = (event: ReactPointerEvent<HTMLElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    heroPointer.dragging = false;
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // The pointer may already have been released by the browser.
    }
  };

  const handlePointerLeave = (event: ReactPointerEvent<HTMLElement>) => {
    endDrag(event);
    heroPointer.x = 0;
    heroPointer.y = 0;
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-cursor="drag"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={handlePointerLeave}
      className="hero relative isolate flex min-h-[100svh] touch-pan-y select-none flex-col overflow-hidden bg-ember text-ink"
    >
      {/* CSS atmosphere sits beneath the WebGL layer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_8%_0%,rgba(255,184,110,0.4)_0%,rgba(255,122,26,0)_48%)]" />
        <div className="hero-grid absolute inset-0 opacity-60" />
        <div className="absolute left-1/2 top-1/2 h-[min(78vw,880px)] w-[min(78vw,880px)] -translate-x-[18%] -translate-y-1/2 rounded-full border border-ink/10" />
        <div className="absolute left-1/2 top-1/2 h-[min(98vw,1120px)] w-[min(98vw,1120px)] -translate-x-[18%] -translate-y-1/2 rounded-full border border-dashed border-ink/10" />
        <div className="hero-vignette absolute inset-0" />
      </div>

      <div className="absolute inset-0 z-20" aria-hidden="true">
        <HeroCanvas />
      </div>
      <p className="sr-only">
        Interactive 3D jar of BRASA {flavor.fullName}. Drag to rotate the jar, or use the numbered
        buttons to switch flavors.
      </p>

      <div
        data-hero-copy
        className="relative z-30 mx-auto flex w-full max-w-[1680px] flex-1 flex-col px-5 pb-4 pt-[5.25rem] sm:px-8 sm:pb-6 sm:pt-24 lg:px-[4vw] lg:pb-8 lg:pt-28"
      >
        {/* Eyebrow row */}
        <div data-hero-reveal className="flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-ink/25 bg-ember/30 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-ink" />
            </span>
            Small-batch hot sauce — Brooklyn, NY
          </div>
          <div className="hidden items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] sm:flex">
            <span className="text-sm leading-none tracking-[0.08em]">★★★★★</span>
            <span>4.9 · 2,300+ heat seekers</span>
          </div>
        </div>

        {/* Headline and desktop ornament */}
        <div className="relative flex flex-1 flex-col lg:justify-end xl:justify-center">
          <h1 className="hero-title pointer-events-none relative z-10 mt-[28svh] font-display uppercase lg:mt-0">
            <span className="block overflow-hidden py-[0.045em] -my-[0.045em]">
              <span data-hero-line className="block origin-bottom-left">
                Fire
              </span>
            </span>
            <span className="block overflow-hidden py-[0.045em] -my-[0.045em]">
              <span data-hero-line className="hero-stroke block origin-bottom-left">
                In a
              </span>
            </span>
            <span className="block overflow-hidden py-[0.045em] -my-[0.045em]">
              <span data-hero-line className="block origin-bottom-left">
                Jar.
              </span>
            </span>
          </h1>

          <div
            data-hero-reveal
            className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
          >
            <span className="vertical-rl text-[10px] font-bold uppercase tracking-[0.32em] text-ink/60">
              Drag to spin — 360°
            </span>
            <span className="h-16 w-px bg-ink/25" />
          </div>

          <div data-hero-reveal className="pointer-events-none absolute right-[3.5%] top-[10%] hidden xl:block">
            <CircularBadge
              text="SMALL BATCH • SLOW ROASTED • NO SHORTCUTS • "
              size={118}
              className="text-ink/85"
            >
              <Sparkle className="h-7 w-7 text-ink" />
            </CircularBadge>
          </div>
        </div>

        {/* Bottom call-to-action row */}
        <div className="relative mt-3 flex flex-col gap-4 lg:mt-0 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="max-w-[420px]">
            <p
              data-hero-reveal
              className="max-w-[360px] text-[13.5px] leading-snug text-ink/80 sm:max-w-[410px] sm:text-[15px] sm:leading-relaxed"
            >
              Slow-roasted habanero. Sixty-day black garlic. Oak smoke. One jar of unapologetic heat
              that makes everything taste louder.
            </p>
            <div data-hero-reveal className="mt-3 flex flex-wrap items-center gap-2.5 sm:mt-5">
              <Magnetic>
                <button
                  type="button"
                  onClick={() => addItem(activeId)}
                  className="btn btn-ink"
                  data-cursor="hover"
                >
                  Add to bag — ${flavor.price}
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </Magnetic>
              <button
                type="button"
                onClick={() => scrollToTarget("#story")}
                className="btn btn-outline-ink hidden sm:inline-flex"
              >
                Our fire
                <ArrowDown className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div data-hero-reveal className="flex flex-col items-start gap-2.5 lg:items-end">
            <div className="flex max-w-full items-center gap-2.5 rounded-full border border-ink/20 bg-ink py-2 pl-2 pr-4 text-cream shadow-[0_14px_30px_rgba(9,8,7,0.22)]">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ember font-display text-sm leading-none text-ink">
                {flavor.number}
              </span>
              <div className="min-w-0 leading-tight">
                <p className="text-[8.5px] font-bold uppercase tracking-[0.22em] text-cream/55">
                  Now pouring
                </p>
                <p className="whitespace-nowrap text-[10.5px] font-bold uppercase tracking-[0.13em]">
                  <span className="sm:hidden">{flavor.name}</span>
                  <span className="hidden sm:inline">{flavor.fullName}</span>
                </p>
              </div>
              <span className="ml-1 flex shrink-0 items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <FlameIcon
                    key={index}
                    className={`h-3.5 w-3.5 ${index < flavor.heat ? "text-ember" : "text-cream/20"}`}
                  />
                ))}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-[9.5px] font-bold uppercase tracking-[0.2em] text-ink/65">
              <span className="mr-1">Switch jar</span>
              {flavors.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    heroVariant.set(item.id);
                  }}
                  aria-label={`Show ${item.name} in 3D`}
                  aria-pressed={activeId === item.id}
                  className={`rounded-full border px-3 py-1 text-[10px] font-bold tracking-[0.14em] transition-all duration-300 ${
                    activeId === item.id
                      ? "border-ink bg-ink text-cream"
                      : "border-ink/30 text-ink hover:border-ink hover:bg-ink/10"
                  }`}
                >
                  {item.number}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom ticker line */}
        <div
          data-hero-reveal
          className="mt-3 flex items-center justify-between gap-4 border-t border-ink/15 pt-2.5 text-[9px] font-bold uppercase tracking-[0.2em] text-ink/60 sm:mt-5 sm:text-[10px]"
        >
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 animate-bounce rounded-full bg-ink" />
            Scroll to turn up the heat
          </span>
          <span className="hidden md:inline">Est. 2019 — Small batch, big trouble</span>
          <span>270 ml / 9.5 fl oz</span>
        </div>
      </div>

      {/* Print grain over everything, including the render */}
      <div
        aria-hidden="true"
        className="noise pointer-events-none absolute inset-0 z-40 opacity-[0.16] mix-blend-soft-light"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-ink/10 to-transparent"
      />
    </section>
  );
}
