"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { useScrollLock } from "@/lib/hooks";
import { flavors, getFlavor, type FlavorId } from "@/lib/products";
import CssJar from "./CssJar";
import { ArrowRight, ArrowUpRight, Close, FlameIcon, Sparkle } from "./ui/Icons";

export default function Pairings() {
  const [activeId, setActiveId] = useState<FlavorId | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const { addItem } = useCart();
  const activeFlavor = activeId ? getFlavor(activeId) : null;

  useScrollLock(activeId !== null);

  useEffect(() => {
    if (!activeId) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", handleKey);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 180);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.clearTimeout(focusTimer);
    };
  }, [activeId]);

  const handleAdd = () => {
    if (!activeFlavor) return;
    addItem(activeFlavor.id);
    setActiveId(null);
  };

  const activeRecipe = activeFlavor?.pairing.recipe;
  const titleWords = activeFlavor ? activeFlavor.pairing.title.split(" ") : [];
  const titleLast = titleWords.pop() ?? "";
  const titleLead = titleWords.join(" ");

  return (
    <section id="pairings" className="relative overflow-hidden bg-cream text-ink">
      <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-multiply" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-ember/15 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1680px] px-5 py-20 sm:px-8 lg:px-[4vw] lg:py-32">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-5">
          <span className="section-tag">
            <span className="text-ember">03</span> / Serving Suggestions
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink/50">
            Three jars · Three recipes · Zero boring dinners
          </span>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:items-end lg:gap-10">
          <h2 className="font-display text-[clamp(3.1rem,9vw,9.6rem)] uppercase leading-[0.85] tracking-[-0.015em] lg:col-span-9">
            <span className="block">Don’t just</span>
            <span className="block">pour it.</span>
            <span className="mt-1 block font-serif text-[1.1em] font-normal normal-case italic leading-[0.78] tracking-[-0.02em] text-ember">
              Unleash it.
            </span>
          </h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-ink/65 lg:col-span-3 lg:pb-3">
            Each sauce was built for a plate, not just a spoon. Here are the three ways our kitchen
            crew reaches for them on a weeknight — full recipes included.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-16 lg:gap-7">
          {flavors.map((flavor) => {
            const pairing = flavor.pairing;
            return (
              <article
                key={flavor.id}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-ink/10 bg-bone shadow-[0_18px_50px_rgba(9,8,7,0.08)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_34px_70px_rgba(9,8,7,0.18)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-coal">
                  <Image
                    src={flavor.image}
                    alt={flavor.imageAlt}
                    fill
                    quality={86}
                    sizes="(min-width: 1024px) 30vw, (min-width: 768px) 31vw, 92vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/25" />

                  <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-cream/95 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-ink shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                    No. {flavor.number} · {flavor.name}
                  </div>
                  <div className="absolute right-4 top-4 z-10 rounded-full bg-ink/65 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.17em] text-cream backdrop-blur-md">
                    {pairing.recipe.time}
                  </div>

                  <CssJar
                    flavor={flavor.id}
                    width="clamp(92px, 8vw, 128px)"
                    className="pointer-events-none absolute bottom-4 right-4 z-10 origin-bottom transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-[5deg]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ember">
                    Pairs with {flavor.name}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(1.9rem,2.7vw,2.7rem)] uppercase leading-[0.9] tracking-[-0.005em]">
                    {pairing.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{pairing.blurb}</p>

                  <div className="mt-auto flex items-center justify-between gap-4 pt-6">
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em]">
                      Get the recipe
                    </span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-cream transition-all duration-300 group-hover:bg-ember group-hover:text-ink">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveId(flavor.id)}
                  aria-haspopup="dialog"
                  aria-label={`Open recipe for ${pairing.title}`}
                  className="absolute inset-0 z-20 rounded-[1.75rem]"
                />
              </article>
            );
          })}
        </div>

        <p className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-ink/15 pt-5 text-[10px] font-bold uppercase tracking-[0.2em] text-ink/45">
          <span className="inline-flex items-center gap-2">
            <Sparkle className="h-3 w-3 text-ember" />
            Tap any card for the full recipe
          </span>
          <span>All recipes ready in 20 minutes or less</span>
        </p>
      </div>

      <AnimatePresence>
        {activeFlavor && activeRecipe && (
          <motion.div
            key="recipe-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
          >
            <button
              type="button"
              tabIndex={-1}
              aria-label="Close recipe"
              onClick={() => setActiveId(null)}
              className="absolute inset-0 h-full w-full cursor-default bg-ink/75 backdrop-blur-md"
            />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="recipe-title"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 22, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 260, damping: 28, mass: 0.85 }}
              className="relative z-10 flex max-h-[92svh] w-full max-w-[980px] flex-col overflow-hidden rounded-[1.75rem] bg-cream text-ink shadow-[0_50px_120px_rgba(0,0,0,0.5)] sm:max-h-[90svh] sm:rounded-[2rem]"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={() => setActiveId(null)}
                aria-label="Close recipe"
                className="absolute right-4 top-4 z-30 grid h-10 w-10 place-items-center rounded-full bg-ink text-cream shadow-lg transition-colors duration-300 hover:bg-ember hover:text-ink"
              >
                <Close className="h-4 w-4" />
              </button>

              <div
                className="grid overflow-y-auto overscroll-contain md:grid-cols-[0.92fr_1.08fr]"
                data-lenis-prevent
              >
                {/* Image panel */}
                <div className="relative min-h-[280px] overflow-hidden bg-coal sm:min-h-[340px] md:min-h-[640px]">
                  <Image
                    src={activeFlavor.image}
                    alt={activeFlavor.imageAlt}
                    fill
                    quality={86}
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/5 to-ink/25" />
                  <div className="absolute left-4 top-4 rounded-full bg-ink/60 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-cream backdrop-blur-md sm:left-5 sm:top-5">
                    BRASA pairing · No. {activeFlavor.number}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 hidden items-end justify-between sm:flex md:right-4">
                    <p className="max-w-[55%] text-[10px] font-bold uppercase leading-relaxed tracking-[0.2em] text-cream/80">
                      {activeFlavor.fullName}
                      <br />
                      <span className="text-cream/50">270 ml · Small batch · Brooklyn, NY</span>
                    </p>
                  </div>
                  <CssJar
                    flavor={activeFlavor.id}
                    width="clamp(96px, 10vw, 138px)"
                    className="pointer-events-none absolute bottom-4 right-4 z-10 sm:bottom-6 sm:right-5"
                  />
                </div>

                {/* Recipe panel */}
                <div className="p-6 pt-7 sm:p-8 sm:pt-9 lg:p-10">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ember">
                    Recipe · {activeRecipe.time} · {activeRecipe.serves}
                  </p>
                  <h3
                    id="recipe-title"
                    className="mt-3 font-display text-[clamp(2.3rem,4.6vw,3.7rem)] uppercase leading-[0.86] tracking-[-0.012em]"
                  >
                    {titleLead}{" "}
                    <span className="text-ember">{titleLast}</span>
                  </h3>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-ink/15 bg-ink/[0.03] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em]">
                      Time · {activeRecipe.time}
                    </span>
                    <span className="rounded-full border border-ink/15 bg-ink/[0.03] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em]">
                      {activeRecipe.serves}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ember/30 bg-ember/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-ink">
                      <FlameIcon className="h-3 w-3 text-ember" />
                      {activeFlavor.heatLabel}
                    </span>
                  </div>

                  <p className="mt-5 text-[15px] leading-relaxed text-ink/70">
                    {activeRecipe.intro}
                  </p>

                  <div className="mt-6 border-t border-ink/10 pt-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ember">
                      You’ll need
                    </p>
                    <ul className="mt-3 space-y-2">
                      {activeRecipe.ingredients.map((ingredient) => (
                        <li key={ingredient} className="flex items-start gap-2.5 text-sm leading-snug text-ink/80">
                          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                          {ingredient}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-ink/10 pt-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ember">
                      The method
                    </p>
                    <ol className="mt-3 space-y-3">
                      {activeRecipe.steps.map((step, index) => (
                        <li key={step} className="flex gap-3">
                          <span className="w-6 shrink-0 font-display text-lg leading-tight text-ember">
                            0{index + 1}
                          </span>
                          <p className="text-sm leading-relaxed text-ink/80">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-ink/10 pt-6">
                    <button type="button" onClick={handleAdd} className="btn btn-ink">
                      Add {activeFlavor.name} — ${activeFlavor.price}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
                      270 ml jar · Free shipping over $40
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
