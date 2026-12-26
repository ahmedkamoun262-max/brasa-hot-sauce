"use client";

import type { MouseEvent } from "react";
import { scrollToTarget } from "@/lib/scroll";
import { ArrowDown, ArrowUpRight } from "./ui/Icons";

const SHOP_LINKS = [
  { label: "The Lineup", href: "#sauces" },
  { label: "Inside the Jar", href: "#ingredients" },
  { label: "Pairings & Recipes", href: "#pairings" },
  { label: "The Heat Club", href: "#heat-club" },
];

const EXPLORE_LINKS = [
  { label: "Our Fire", href: "#story" },
  { label: "The 3D Jar", href: "#hero" },
  { label: "Smoked Habanero", href: "#sauces" },
  { label: "Miso Chili Crisp", href: "#sauces" },
];

const CONTACT_LINKS = [
  { label: "hello@brasa.sauce", href: "mailto:hello@brasa.sauce" },
  { label: "Wholesale", href: "mailto:hello@brasa.sauce?subject=Wholesale%20inquiry" },
  { label: "Press & Collabs", href: "mailto:hello@brasa.sauce?subject=Press%20%26%20collabs" },
];

export default function Footer() {
  const handleAnchor = (event: MouseEvent<HTMLAnchorElement>, target: string) => {
    event.preventDefault();
    scrollToTarget(target);
  };

  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div aria-hidden="true" className="hazard-strip h-2.5 w-full" />
      <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 opacity-[0.07]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-ember/15 blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1680px] px-5 pt-16 sm:px-8 lg:px-[4vw] lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <button
              type="button"
              onClick={() => scrollToTarget("#hero")}
              className="group inline-flex items-center gap-2 rounded-full py-1 pr-3 focus-visible:outline-none"
              aria-label="BRASA — back to top"
            >
              <span className="font-display text-[34px] uppercase leading-none tracking-[0.015em]">
                BRASA
              </span>
              <span className="mb-1 block h-2.5 w-2.5 rounded-full bg-ember transition-transform duration-300 group-hover:scale-125" />
              <span className="mb-3.5 text-[10px] font-bold leading-none">®</span>
            </button>

            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-cream/60">
              Small-batch hot sauce, slow-roasted in Bushwick since 2019. Nine ingredients. Zero
              apologies. Fire in every jar.
            </p>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-cream/15 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-cream/65">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ember opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ember" />
              </span>
              Shipping from Brooklyn, NY
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:gap-6 lg:pl-6">
            <nav aria-label="Shop">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.24em] text-cream/35">
                Shop
              </h2>
              <ul className="mt-5 space-y-3">
                {SHOP_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(event) => handleAnchor(event, link.href)}
                      className="group inline-flex items-center gap-1.5 text-[15px] text-cream/70 transition-colors duration-300 hover:text-ember"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Explore">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.24em] text-cream/35">
                Explore
              </h2>
              <ul className="mt-5 space-y-3">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(event) => handleAnchor(event, link.href)}
                      className="group inline-flex items-center gap-1.5 text-[15px] text-cream/70 transition-colors duration-300 hover:text-ember"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.24em] text-cream/35">
                Say hello
              </h2>
              <ul className="mt-5 space-y-3">
                {CONTACT_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[15px] text-cream/70 underline-offset-4 transition-colors duration-300 hover:text-ember hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[10px] font-bold uppercase leading-relaxed tracking-[0.18em] text-cream/35">
                42 Wyckoff Ave
                <br />
                Brooklyn, NY 11237
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-cream/10 pt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 BRASA — Fire in a jar. All rights reserved.</p>
          <p className="hidden lg:block">Small batch · Slow roasted · No shortcuts</p>
          <div className="flex items-center gap-6">
            <span>Made with fire in Brooklyn, NY</span>
            <button
              type="button"
              onClick={() => scrollToTarget("#hero")}
              className="group inline-flex items-center gap-2 text-cream/60 transition-colors duration-300 hover:text-ember"
            >
              Back to top
              <span className="grid h-8 w-8 place-items-center rounded-full border border-cream/20 transition-all duration-300 group-hover:border-ember group-hover:bg-ember group-hover:text-ink">
                <ArrowDown className="h-3.5 w-3.5 rotate-180" />
              </span>
            </button>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="-mb-[0.13em] mt-6 select-none text-center font-display text-[clamp(7.5rem,29vw,32rem)] uppercase leading-[0.74] tracking-[-0.015em] text-ember sm:mt-8"
        >
          BRASA
        </p>
      </div>
    </footer>
  );
}
