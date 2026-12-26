"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";
import { ingredients } from "@/lib/products";
import { Minus, Plus, Sparkle } from "./ui/Icons";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Ingredients() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const image = imageRef.current;
    if (!section || !card || !image) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.fromTo(
        image,
        { yPercent: -5.5 },
        {
          yPercent: 5.5,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      return () => {
        tween.scrollTrigger?.kill();
        gsap.set(image, { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="ingredients" ref={sectionRef} className="relative overflow-hidden bg-ink text-cream">
      <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 opacity-[0.07]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-24 h-[560px] w-[560px] rounded-full bg-ember/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-[1680px] px-5 py-20 sm:px-8 lg:px-[4vw] lg:py-32">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cream/15 pb-5">
          <span className="section-tag">
            <span className="text-ember">02</span> / Inside the Jar
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-cream/45">
            Small-batch, small-print — nothing to hide
          </span>
        </div>

        <div className="mt-12 flex flex-col gap-6 lg:mt-16 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2 className="font-display text-[clamp(2.8rem,9vw,9.6rem)] uppercase leading-[0.84] tracking-[-0.015em]">
            <span className="block">Nine ingredients.</span>
            <span className="block text-ember">Zero apologies.</span>
          </h2>
          <p className="max-w-sm shrink-0 text-[15px] leading-relaxed text-cream/65 lg:pb-3 lg:text-base">
            No fillers, no thickeners, no mystery “spices.” Just fire-roasted produce, a lot of
            patience and a short list we are proud to print on every label.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          {/* Macro image with hotspots */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <figure>
              <div
                ref={cardRef}
                className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] border border-cream/10 bg-coal shadow-[0_40px_90px_rgba(0,0,0,0.45)] sm:aspect-square lg:aspect-[4/5]"
              >
                <div ref={imageRef} className="absolute inset-x-0 -inset-y-[9%]">
                  <Image
                    src="/images/ingredients-macro.png"
                    alt="Macro still life of fire-roasted habaneros, black garlic, charred lime and smoked paprika on dark stone with a spoonful of sauce"
                    fill
                    quality={88}
                    sizes="(min-width: 1024px) 52vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/25"
                />

                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-cream/15 bg-ink/45 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-cream/90 backdrop-blur-md sm:left-5 sm:top-5">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                  Macro · No. 01
                </div>

                {ingredients.map((item, index) => {
                  const active = activeIndex === index;
                  const alignRight = item.hotspot.x > 62;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`${item.name} — ${item.kicker}`}
                      aria-pressed={active}
                      style={{ left: `${item.hotspot.x}%`, top: `${item.hotspot.y}%` }}
                      className="group absolute z-10 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute inset-0 rounded-full border transition-all duration-500 ${
                          active
                            ? "scale-100 border-ember/70 bg-ember/15"
                            : "scale-75 border-cream/30 bg-ink/20 group-hover:scale-100 group-hover:border-ember/60"
                        }`}
                      />
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 animate-ping rounded-full border border-ember/70"
                        />
                      )}
                      <span
                        aria-hidden="true"
                        className={`relative h-2.5 w-2.5 rounded-full shadow-[0_0_14px_rgba(255,77,10,0.9)] transition-all duration-300 ${
                          active ? "scale-125 bg-ember" : "bg-cream group-hover:bg-ember"
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute top-[calc(100%_+_4px)] whitespace-nowrap rounded-full px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] shadow-[0_10px_24px_rgba(0,0,0,0.35)] transition-all duration-300 ${
                          alignRight ? "right-0" : "left-1/2 -translate-x-1/2"
                        } ${
                          active
                            ? "translate-y-0 bg-ember text-ink opacity-100"
                            : "translate-y-1 bg-cream text-ink opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                        }`}
                      >
                        {item.name}
                      </span>
                    </button>
                  );
                })}
              </div>

              <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 px-1 text-[10px] font-bold uppercase tracking-[0.18em] text-cream/45">
                <span>Fig. 01 — Habanero, black garlic, charred lime & oak smoke</span>
                <span className="inline-flex items-center gap-2 text-cream/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                  Tap a glowing dot
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Ingredient accordion */}
          <div className="lg:col-span-6">
            <div className="flex items-start gap-4">
              <Sparkle className="mt-1.5 hidden h-7 w-7 shrink-0 text-ember sm:block" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-ember">
                  The short list
                </p>
                <h3 className="mt-2 font-display text-[clamp(2.1rem,3.6vw,3.4rem)] uppercase leading-[0.9]">
                  Only what belongs.
                </h3>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-cream/65">
                  Four heroes do most of the heavy lifting. Select an ingredient — or tap a dot on
                  the photo — to see why it earned its place in the jar.
                </p>
              </div>
            </div>

            <div className="mt-8 border-t border-cream/15">
              {ingredients.map((item, index) => {
                const active = activeIndex === index;
                const buttonId = `ingredient-button-${item.id}`;
                const panelId = `ingredient-panel-${item.id}`;
                return (
                  <div key={item.id} className="border-b border-cream/15">
                    <h4>
                      <button
                        id={buttonId}
                        type="button"
                        onClick={() => setActiveIndex(active ? -1 : index)}
                        aria-expanded={active}
                        aria-controls={panelId}
                        className="group flex w-full items-start gap-3 py-5 text-left sm:gap-5 sm:py-6"
                      >
                        <span className="mt-1.5 w-6 shrink-0 text-[10px] font-bold tracking-[0.2em] text-ember sm:w-7">
                          0{index + 1}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span
                            className={`block font-display text-[clamp(1.55rem,2.3vw,2.25rem)] uppercase leading-[1.02] tracking-[-0.005em] transition-colors duration-300 ${
                              active ? "text-cream" : "text-cream/70 group-hover:text-cream"
                            }`}
                          >
                            {item.name}
                          </span>
                          <span className="mt-1.5 block text-[10.5px] font-bold uppercase tracking-[0.16em] text-cream/45">
                            {item.kicker}
                          </span>
                        </span>
                        <span
                          className={`mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                            active
                              ? "rotate-180 border-ember bg-ember text-ink"
                              : "border-cream/20 text-cream/70 group-hover:border-ember group-hover:text-ember"
                          }`}
                        >
                          {active ? (
                            <Minus className="h-3.5 w-3.5" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" />
                          )}
                        </span>
                      </button>
                    </h4>

                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.div
                          key="panel"
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            height: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                            opacity: { duration: 0.3 },
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 pr-2 sm:pl-[3.25rem]">
                            <p className="max-w-xl text-[15px] leading-relaxed text-cream/70">
                              {item.description}
                            </p>
                            <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.18em] text-ember/90">
                              {item.meta}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-cream/10 bg-cream/[0.035] p-5 sm:p-6">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ember text-ink">
                <Sparkle className="h-4 w-4" />
              </span>
              <div>
                <p className="font-semibold leading-snug text-cream">
                  No gums. No dyes. No “natural flavors.” Ever.
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-cream/55">
                  If it isn’t food, it doesn’t make the jar. Full ingredient list printed on every
                  label — nothing tucked behind fine print.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
