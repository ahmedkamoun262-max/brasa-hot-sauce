"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCart } from "@/lib/cart";
import { heroVariant } from "@/lib/hero-store";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";
import { flavors, type Flavor, type FlavorId } from "@/lib/products";
import { scrollToTarget } from "@/lib/scroll";
import CssJar from "./CssJar";
import CircularBadge from "./ui/CircularBadge";
import { ArrowRight, CubeIcon, FlameIcon, Sparkle } from "./ui/Icons";
import Magnetic from "./ui/Magnetic";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Theme {
  panel: string;
  muted: string;
  chip: string;
  frame: string;
  btn: string;
  btnGhost: string;
  index: string;
  divider: string;
  badge: string;
  namePop: string;
  pattern: string;
  flame: string;
  chipIcon: string;
}

const THEMES: Record<FlavorId, Theme> = {
  habanero: {
    panel: "bg-ember text-ink",
    muted: "text-ink/75",
    chip: "border-ink/25 bg-ink/[0.04] text-ink/85",
    frame: "border-ink/15",
    btn: "btn-ink",
    btnGhost: "btn-outline-ink",
    index: "lineup-index-dark",
    divider: "border-ink/20",
    badge: "bg-ink text-cream",
    namePop: "text-ink",
    pattern: "lineup-stripes-dark",
    flame: "text-ink",
    chipIcon: "text-ink",
  },
  chipotle: {
    panel: "bg-cream text-ink",
    muted: "text-ink/70",
    chip: "border-ink/20 bg-ink/[0.035] text-ink/80",
    frame: "border-ink/10",
    btn: "btn-ink",
    btnGhost: "btn-outline-ink",
    index: "lineup-index-dark",
    divider: "border-ink/15",
    badge: "bg-ember text-ink",
    namePop: "text-ember",
    pattern: "lineup-dots-dark",
    flame: "text-ember",
    chipIcon: "text-ember",
  },
  crisp: {
    panel: "bg-ink text-cream",
    muted: "text-cream/70",
    chip: "border-cream/20 bg-cream/[0.04] text-cream/85",
    frame: "border-cream/15",
    btn: "btn-ember",
    btnGhost: "btn-outline-cream",
    index: "lineup-index-light",
    divider: "border-cream/15",
    badge: "bg-ember text-ink",
    namePop: "text-ember",
    pattern: "lineup-stripes-light",
    flame: "text-ember",
    chipIcon: "text-ember",
  },
};

function FlavorPanel({ flavor, index }: { flavor: Flavor; index: number }) {
  const { addItem } = useCart();
  const theme = THEMES[flavor.id];

  const inspectIn3D = () => {
    heroVariant.set(flavor.id);
    scrollToTarget("#hero");
  };

  return (
    <article
      className={`lineup-panel relative flex min-h-[100svh] w-full shrink-0 flex-col justify-center overflow-hidden px-5 pb-12 pt-28 sm:px-8 lg:h-screen lg:w-screen lg:px-[4vw] lg:pb-8 lg:pt-24 ${theme.panel}`}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className={`absolute inset-0 ${theme.pattern}`} />
        <span
          className={`lineup-index absolute -right-3 top-20 select-none font-display text-[42vw] leading-none lg:top-1/2 lg:-translate-y-1/2 lg:text-[29vw] ${theme.index}`}
        >
          {flavor.number}
        </span>
        <div className="absolute -left-28 bottom-0 h-96 w-96 rounded-full bg-ember/20 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-1 flex-col justify-center">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Copy */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] ${theme.badge}`}
              >
                No. {flavor.number} — {flavor.tagline}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-55">
                270 ml · Small batch
              </span>
            </div>

            <h3 className="lineup-name mt-5 font-display text-[clamp(3.6rem,8.2vw,9.6rem)] uppercase leading-[0.82] tracking-[-0.015em]">
              <span className="block">{flavor.nameLines[0]}</span>
              <span className={`block ${theme.namePop}`}>{flavor.nameLines[1]}</span>
            </h3>

            <p className={`mt-5 max-w-[560px] text-[15px] leading-relaxed sm:text-base lg:mt-6 lg:text-lg ${theme.muted}`}>
              {flavor.description}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2 lg:mt-6" aria-label="Tasting notes">
              {flavor.notes.map((note) => (
                <li
                  key={note}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] ${theme.chip}`}
                >
                  <Sparkle className={`h-2.5 w-2.5 ${theme.chipIcon}`} />
                  {note}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-6">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">
                  Heat
                </span>
                <span className="flex items-center gap-0.5" aria-label={`${flavor.heat} out of 5 heat`}>
                  {Array.from({ length: 5 }).map((_, flameIndex) => (
                    <FlameIcon
                      key={flameIndex}
                      className={`h-4 w-4 ${
                        flameIndex < flavor.heat ? theme.flame : "opacity-20"
                      }`}
                    />
                  ))}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em]">
                  {flavor.heatLabel}
                </span>
              </div>
              <span className="hidden h-4 w-px bg-current opacity-20 sm:block" />
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-3xl leading-none">${flavor.price}</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] opacity-55">
                  / 270 ml jar
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5 lg:mt-7">
              <Magnetic>
                <button
                  type="button"
                  onClick={() => addItem(flavor.id)}
                  className={`btn ${theme.btn}`}
                >
                  Add to bag — ${flavor.price}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </Magnetic>
              <button type="button" onClick={inspectIn3D} className={`btn ${theme.btnGhost}`}>
                Inspect in 3D
                <CubeIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Visual */}
          <div className="relative lg:col-span-5">
            <div className="group/visual relative mx-auto w-[82%] max-w-[400px] sm:w-[66%] lg:mx-0 lg:ml-auto lg:w-[86%] lg:max-w-none">
              <div
                className={`relative aspect-[4/5] overflow-hidden rounded-[2rem] border shadow-[0_30px_70px_rgba(9,8,7,0.25)] ${theme.frame}`}
              >
                <Image
                  src={flavor.image}
                  alt={flavor.imageAlt}
                  fill
                  priority={index === 0}
                  quality={86}
                  sizes="(min-width: 1024px) 36vw, (min-width: 640px) 56vw, 76vw"
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover/visual:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full bg-ink/60 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-cream backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                  Made for this jar
                </div>
                <div className="absolute bottom-5 right-5 left-28 text-right sm:left-36">
                  <p className="text-[9px] font-bold uppercase tracking-[0.24em] text-ember">
                    Pairs with
                  </p>
                  <p className="mt-1 font-display text-[clamp(1.5rem,2.2vw,2.1rem)] uppercase leading-[0.95] text-cream">
                    {flavor.pairing.title}
                  </p>
                </div>
              </div>

              <CssJar
                flavor={flavor.id}
                width="clamp(122px, 13.5vw, 212px)"
                className="pointer-events-none absolute -bottom-8 -left-3 z-20 origin-bottom transition-transform duration-700 ease-out group-hover/visual:-translate-y-2 group-hover/visual:-rotate-[4deg] sm:-left-6 lg:-left-10"
              />

              <div className="absolute -right-3 top-4 z-20 sm:-right-6">
                <CircularBadge
                  text={`${flavor.fullName.toUpperCase()} • SMALL BATCH • `}
                  size={96}
                  className={`rounded-full shadow-[0_16px_30px_rgba(9,8,7,0.22)] ${theme.badge}`}
                >
                  <span className="font-display text-3xl leading-none">{flavor.number}</span>
                </CircularBadge>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`relative z-10 mx-auto mt-8 flex w-full max-w-[1500px] items-center justify-between gap-4 border-t pt-4 text-[10px] font-bold uppercase tracking-[0.22em] opacity-65 lg:mt-6 ${theme.divider}`}
      >
        <span>
          {flavor.number} / 03 · The Lineup
        </span>
        <span className="hidden sm:inline">
          {index < flavors.length - 1 ? "Keep scrolling to taste →" : "That’s the whole arsenal"}
        </span>
        <span>{flavor.pairing.title}</span>
      </div>
    </article>
  );
}

export default function FlavorLineup() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: track,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        gsap.set(track, { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="sauces" ref={sectionRef} className="relative overflow-x-clip bg-cream text-ink">
      <h2 className="sr-only">The Lineup — three small-batch hot sauces</h2>
      <div
        ref={trackRef}
        className="flex w-full flex-col lg:h-screen lg:w-max lg:flex-row lg:flex-nowrap lg:will-change-transform"
      >
        {flavors.map((flavor, index) => (
          <FlavorPanel key={flavor.id} flavor={flavor} index={index} />
        ))}
      </div>
    </section>
  );
}
