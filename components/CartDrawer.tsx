"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FREE_SHIPPING_THRESHOLD, useCart } from "@/lib/cart";
import { useScrollLock } from "@/lib/hooks";
import { getFlavor } from "@/lib/products";
import { scrollToTarget } from "@/lib/scroll";
import CssJar from "./CssJar";
import { ArrowRight, Check, Close, Minus, Plus } from "./ui/Icons";

export default function CartDrawer() {
  const {
    lines,
    count,
    subtotal,
    shipping,
    total,
    isOpen,
    closeCart,
    setQty,
    removeItem,
    clearCart,
  } = useCart();
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);

  useScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", handleKey);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 160);
    return () => {
      window.removeEventListener("keydown", handleKey);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen, closeCart]);

  useEffect(() => {
    if (isOpen) return;
    const resetTimer = window.setTimeout(() => setPlaced(false), 350);
    return () => window.clearTimeout(resetTimer);
  }, [isOpen]);

  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleCheckout = () => {
    if (lines.length === 0) return;
    setOrderId(`BRASA-${Math.floor(100000 + Math.random() * 900000)}`);
    setPlaced(true);
    clearCart();
  };

  const handleBrowse = () => {
    closeCart();
    window.setTimeout(() => scrollToTarget("#sauces"), 450);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Shopping bag">
          <motion.button
            type="button"
            tabIndex={-1}
            aria-label="Close bag"
            onClick={closeCart}
            className="absolute inset-0 h-full w-full cursor-default bg-ink/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          <motion.aside
            className="absolute inset-y-0 right-0 flex h-full w-full max-w-[460px] flex-col bg-cream text-ink shadow-[-20px_0_60px_rgba(0,0,0,0.35)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 33, mass: 0.9 }}
          >
            <div className="h-1.5 w-full shrink-0 bg-ember" />

            <div className="flex shrink-0 items-center justify-between border-b border-ink/10 px-6 py-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink/45">
                  BRASA — Small batch heat
                </p>
                <h2 className="mt-1 font-display text-3xl uppercase leading-none">
                  Your bag <span className="text-ember">({placed ? 0 : count})</span>
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={closeCart}
                aria-label="Close bag"
                className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 transition-colors duration-300 hover:bg-ink hover:text-cream"
              >
                <Close className="h-4 w-4" />
              </button>
            </div>

            {placed ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 280, damping: 18 }}
                  className="grid h-20 w-20 place-items-center rounded-full bg-ember text-ink"
                >
                  <Check className="h-8 w-8" />
                </motion.div>
                <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.24em] text-ember">
                  Order {orderId}
                </p>
                <h3 className="mt-3 font-display text-5xl uppercase leading-[0.88]">
                  Heat
                  <br />
                  reserved.
                </h3>
                <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink/65">
                  This is a concept storefront, so no payment was taken. In the real world,
                  your jars would already be in a box.
                </p>
                <button type="button" onClick={closeCart} className="btn btn-ink mt-8">
                  Keep browsing
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="flex h-40 w-36 items-end justify-center rounded-[2rem] bg-gradient-to-b from-ember/25 via-ember/10 to-transparent pb-4">
                  <CssJar flavor="habanero" width="74px" />
                </div>
                <h3 className="mt-7 font-display text-4xl uppercase leading-[0.9]">
                  Your bag is
                  <br />
                  feeling mild.
                </h3>
                <p className="mt-4 max-w-[260px] text-sm leading-relaxed text-ink/65">
                  Three small-batch sauces. Zero shortcuts. Pick your level of danger.
                </p>
                <button type="button" onClick={handleBrowse} className="btn btn-ink mt-7">
                  Find your heat
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5" data-lenis-prevent>
                  <ul className="space-y-5">
                    {lines.map((line) => {
                      const flavor = getFlavor(line.id);
                      return (
                        <li
                          key={line.id}
                          className="flex gap-4 border-b border-ink/10 pb-5 last:border-b-0 last:pb-0"
                        >
                          <div className="flex h-[112px] w-[84px] shrink-0 items-end justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-ember/25 via-ember/10 to-transparent pt-2">
                            <CssJar flavor={line.id} width="58px" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45">
                                  No. {flavor.number} · {flavor.heat}/5 heat
                                </p>
                                <h3 className="mt-1 font-display text-2xl uppercase leading-none">
                                  {flavor.name}
                                </h3>
                                <p className="mt-1 text-xs text-ink/55">{flavor.tagline}</p>
                              </div>
                              <p className="shrink-0 font-display text-xl">${flavor.price * line.qty}</p>
                            </div>
                            <div className="mt-3.5 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-full border border-ink/15">
                                <button
                                  type="button"
                                  onClick={() => setQty(line.id, line.qty - 1)}
                                  aria-label={`Decrease ${flavor.name} quantity`}
                                  className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-ink hover:text-cream"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </button>
                                <span className="w-7 text-center text-sm font-bold" aria-live="polite">
                                  {line.qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setQty(line.id, line.qty + 1)}
                                  aria-label={`Increase ${flavor.name} quantity`}
                                  className="grid h-8 w-8 place-items-center rounded-full transition-colors hover:bg-ink hover:text-cream"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeItem(line.id)}
                                className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/45 underline-offset-4 transition-colors hover:text-ember hover:underline"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="shrink-0 border-t border-ink/10 bg-bone px-6 py-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink/70">
                      {remaining > 0 ? (
                        <>
                          You&apos;re <span className="text-ember">${remaining}</span> away from free
                          shipping
                        </>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-ember">
                          <Check className="h-3.5 w-3.5" /> Free shipping unlocked
                        </span>
                      )}
                    </p>
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink/40">
                      ${FREE_SHIPPING_THRESHOLD} min
                    </span>
                  </div>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
                    <motion.div
                      className="h-full rounded-full bg-ember"
                      initial={false}
                      animate={{ width: `${progress}%` }}
                      transition={{ type: "spring", stiffness: 140, damping: 24 }}
                    />
                  </div>

                  <dl className="mt-4 space-y-1.5 text-sm">
                    <div className="flex justify-between text-ink/65">
                      <dt>Subtotal</dt>
                      <dd>${subtotal}</dd>
                    </div>
                    <div className="flex justify-between text-ink/65">
                      <dt>Shipping</dt>
                      <dd>{shipping === 0 ? "Free" : `$${shipping}`}</dd>
                    </div>
                    <div className="flex items-baseline justify-between pt-1 font-display text-2xl uppercase">
                      <dt>Total</dt>
                      <dd>${total}</dd>
                    </div>
                  </dl>

                  <button type="button" onClick={handleCheckout} className="btn btn-ink mt-4 w-full">
                    Checkout — ${total}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <p className="mt-3 text-center text-[10px] uppercase tracking-[0.16em] text-ink/40">
                    Concept store · No payment is taken
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
