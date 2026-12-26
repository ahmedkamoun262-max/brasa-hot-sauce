"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";
import { proofStats } from "@/lib/products";
import { Sparkle } from "./ui/Icons";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const WORDS: Array<{ text: string; accent?: boolean }> = [
  { text: "We" },
  { text: "don’t" },
  { text: "make" },
  { text: "sauce." },
  { text: "We" },
  { text: "slow-roast," },
  { text: "smoke," },
  { text: "ferment" },
  { text: "and" },
  { text: "bottle" },
  { text: "fire.", accent: true },
];

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    if (!section || !text) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const words = gsap.utils.toArray<HTMLElement>("[data-word]", text);
      gsap.set(words, { opacity: 0.13 });

      const reveal = gsap.to(words, {
        opacity: 1,
        stagger: 0.12,
        ease: "none",
        scrollTrigger: {
          trigger: text,
          start: "top 82%",
          end: "bottom 46%",
          scrub: 0.7,
        },
      });

      const stats = gsap.from("[data-stat]", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-stat-grid]",
          start: "top 86%",
        },
      });

      return () => {
        reveal.scrollTrigger?.kill();
        stats.scrollTrigger?.kill();
        gsap.set(words, { clearProps: "opacity" });
        gsap.set("[data-stat]", { clearProps: "all" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden bg-ink text-cream"
    >
      <div aria-hidden="true" className="hazard-strip absolute inset-x-0 top-0 h-2.5" />
      <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 opacity-[0.07]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[540px] w-[540px] rounded-full bg-ember/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1680px] px-5 pb-20 pt-24 sm:px-8 lg:px-[4vw] lg:pb-28 lg:pt-36">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cream/15 pb-5">
          <span className="section-tag">
            <span className="text-ember">01</span> / The Obsession
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-cream/45">
            Small batch since 2019 — Bushwick, Brooklyn
          </span>
        </div>

        <div className="relative mt-14 lg:mt-24">
          <Sparkle
            aria-hidden="true"
            className="absolute -top-10 right-0 hidden h-16 w-16 animate-spin-slow text-ember lg:block"
          />
          <h2
            ref={textRef}
            className="max-w-[1500px] font-display text-[clamp(2.85rem,7vw,8.4rem)] uppercase leading-[0.92] tracking-[-0.012em]"
          >
            {WORDS.map((word, index) => (
              <span
                key={`${word.text}-${index}`}
                data-word
                className={`inline-block will-change-[opacity] ${
                  word.accent ? "mr-[0.1em]" : "mr-[0.2em]"
                }`}
              >
                {word.accent ? (
                  <em className="font-serif text-[1.12em] font-normal normal-case italic leading-[0.7] tracking-[-0.02em] text-ember">
                    {word.text}
                  </em>
                ) : (
                  word.text
                )}
              </span>
            ))}
          </h2>
        </div>

        <div className="mt-16 grid gap-10 border-t border-cream/15 pt-8 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-cream/75">
              We started with one dented stockpot, a crate of market habaneros and a stubborn
              belief: heat should have flavor first, fire second.
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-cream/50">
              Six years, three sauces and roughly four thousand scorched batches later, we still
              roast every pepper by hand.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-cream/15 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/65">
              <span className="h-2 w-2 rounded-full bg-ember" />
              Handmade · Never blended · Always loud
            </div>
          </div>

          <dl
            data-stat-grid
            className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-6"
          >
            {proofStats.map((stat) => (
              <div
                key={stat.unit}
                data-stat
                className="flex flex-col border-l border-ember/50 pl-5"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="font-display text-[clamp(3.8rem,6.4vw,7rem)] leading-[0.85] text-ember">
                    {stat.value}
                  </span>
                  <span className="ml-2 font-display text-xl uppercase tracking-wide text-cream/90">
                    {stat.unit}
                  </span>
                  <p className="mt-3 max-w-[190px] text-sm leading-snug text-cream/60">
                    {stat.label}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
