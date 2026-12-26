"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { useScrollLock } from "@/lib/hooks";
import { scrollToTarget } from "@/lib/scroll";
import { ArrowUpRight, BagIcon } from "./ui/Icons";

const NAV_LINKS = [
  { label: "Our Fire", href: "#story" },
  { label: "The Lineup", href: "#sauces" },
  { label: "Ingredients", href: "#ingredients" },
  { label: "Pairings", href: "#pairings" },
  { label: "Heat Club", href: "#heat-club" },
];

export default function Navbar() {
  const { count, openCart } = useCart();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useScrollLock(menuOpen);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 64);
  });

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const go = (target: string) => {
    const wasOpen = menuOpen;
    setMenuOpen(false);
    if (wasOpen) {
      window.setTimeout(() => scrollToTarget(target), 420);
    } else {
      scrollToTarget(target);
    }
  };

  const dark = scrolled || menuOpen;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[70] px-3 pt-3 sm:px-5 sm:pt-4">
        <div
          className={`mx-auto flex max-w-[1560px] items-center justify-between gap-3 rounded-full border px-3 py-2 transition-all duration-500 sm:px-4 ${
            dark
              ? "border-white/10 bg-ink/90 text-cream shadow-[0_18px_50px_rgba(0,0,0,0.3)] backdrop-blur-xl"
              : "border-transparent bg-transparent text-ink"
          }`}
        >
          <button
            type="button"
            onClick={() => go("#hero")}
            className="group flex items-center gap-2 rounded-full py-1 pl-2 pr-3 focus-visible:outline-none"
            aria-label="BRASA — back to top"
          >
            <span className="font-display text-[26px] uppercase leading-none tracking-[0.015em] sm:text-[29px]">
              BRASA
            </span>
            <span className="mb-0.5 block h-2 w-2 rounded-full bg-current transition-colors duration-300 group-hover:bg-ember" />
            <span className="mb-3 text-[9px] font-bold leading-none">®</span>
          </button>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => go(link.href)}
                className={`rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.17em] transition-colors duration-300 xl:px-4 ${
                  dark ? "text-cream/80 hover:bg-cream/10 hover:text-cream" : "text-ink/80 hover:bg-ink/10 hover:text-ink"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go("#sauces")}
              className={`hidden items-center gap-1.5 rounded-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.17em] transition-all duration-300 md:inline-flex ${
                dark
                  ? "bg-ember text-ink hover:bg-cream"
                  : "bg-ink text-cream hover:bg-cream hover:text-ink"
              }`}
            >
              Shop now
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.17em] transition-colors duration-300 ${
                dark
                  ? "border-cream/20 hover:border-cream/50 hover:bg-cream/10"
                  : "border-ink/20 hover:border-ink/50 hover:bg-ink/10"
              }`}
            >
              <BagIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Bag</span>
              <motion.span
                key={count}
                initial={{ scale: 0.6, y: -4 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 18 }}
                className={`grid h-5 min-w-5 place-items-center rounded-full px-1 text-[10px] font-bold leading-none ${
                  dark ? "bg-ember text-ink" : "bg-ink text-cream"
                }`}
              >
                {count}
              </motion.span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className={`grid h-10 w-10 place-items-center rounded-full border transition-colors duration-300 lg:hidden ${
                dark ? "border-cream/20 hover:bg-cream/10" : "border-ink/20 hover:bg-ink/10"
              }`}
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className={`absolute left-0 top-0 h-[2px] w-full rounded-full bg-current transition-transform duration-300 ${
                    menuOpen ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-current transition-transform duration-300 ${
                    menuOpen ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[65] flex flex-col overflow-y-auto bg-ink px-6 pb-10 pt-28 text-cream lg:hidden"
          >
            <div className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-ember/25 blur-[100px]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-ember">
              Menu — Est. 2019
            </p>
            <nav className="relative mt-6 flex flex-1 flex-col" aria-label="Mobile">
              {NAV_LINKS.map((link, index) => (
                <motion.button
                  key={link.href}
                  type="button"
                  onClick={() => go(link.href)}
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + index * 0.055, duration: 0.5, ease: "easeOut" }}
                  className="group flex items-baseline gap-4 border-b border-cream/10 py-4 text-left"
                >
                  <span className="w-7 shrink-0 text-[11px] font-bold tracking-[0.2em] text-ember">
                    0{index + 1}
                  </span>
                  <span className="font-display text-[clamp(2.5rem,12.5vw,4.5rem)] uppercase leading-[0.9] transition-colors duration-300 group-hover:text-ember">
                    {link.label}
                  </span>
                  <ArrowUpRight className="ml-auto h-5 w-5 -translate-x-2 text-ember opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </motion.button>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.5 }}
              className="relative mt-8"
            >
              <button type="button" onClick={() => go("#sauces")} className="btn btn-ember w-full">
                Shop the lineup
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-cream/45">
                Free shipping over $40 · Brooklyn, NY
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
