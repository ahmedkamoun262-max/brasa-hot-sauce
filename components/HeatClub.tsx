"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import CircularBadge from "./ui/CircularBadge";
import { ArrowRight, Check, Sparkle } from "./ui/Icons";

const PERKS = ["15% off your first jar", "Early access to small-batch drops", "Recipes worth burning for"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function HeatClub() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setError("Enter a real email — we need somewhere to send the good stuff.");
      return;
    }
    setError("");
    setSubmittedEmail(value);
  };

  return (
    <section id="heat-club" className="relative overflow-hidden bg-ember text-ink">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="hero-grid absolute inset-0 opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(100%_85%_at_0%_0%,rgba(255,196,130,0.45)_0%,rgba(255,122,26,0)_52%)]" />
        <div className="absolute -left-24 top-24 h-[420px] w-[420px] rounded-full border border-ink/10" />
        <div className="absolute -left-10 top-40 h-[620px] w-[620px] rounded-full border border-dashed border-ink/10" />
        <div className="hero-vignette absolute inset-0" />
      </div>
      <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-soft-light" />

      <div className="relative mx-auto max-w-[1680px] px-5 py-20 sm:px-8 lg:px-[4vw] lg:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <span className="section-tag">
              <span className="rounded-full bg-ink px-2 py-0.5 text-[9px] leading-none text-ember">
                04
              </span>
              / The Heat Club
            </span>

            <h2 className="relative mt-7 font-display text-[clamp(3.3rem,9.6vw,10.5rem)] uppercase leading-[0.8] tracking-[-0.02em]">
              <Sparkle
                aria-hidden="true"
                className="absolute -top-8 right-4 hidden h-14 w-14 animate-spin-slow text-ink sm:block lg:right-10"
              />
              <span className="block">Join the</span>
              <span className="hero-stroke block">Heat Club.</span>
            </h2>

            <p className="mt-7 max-w-lg text-base leading-relaxed text-ink/80 sm:text-lg">
              First dibs on small-batch drops, kitchen-tested recipes and 15% off your first jar.
              No spam — just heat, roughly twice a month.
            </p>

            <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Member perks">
              {PERKS.map((perk) => (
                <li
                  key={perk}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-ink/[0.06] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.14em]"
                >
                  <Check className="h-3.5 w-3.5" />
                  {perk}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-bold uppercase tracking-[0.2em] text-ink/65">
              <span className="flex items-center gap-0.5">
                <span className="text-xs leading-none tracking-[0.06em]">★★★★★</span>
                <span className="ml-1.5">4.9 from 2,300+ reviews</span>
              </span>
              <span className="hidden h-3 w-px bg-ink/25 sm:block" />
              <span>12,400+ heat seekers already in</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[500px]">
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-[2rem] border border-ink/40 bg-ink p-6 text-cream shadow-[0_44px_100px_rgba(9,8,7,0.4)] sm:p-8 lg:p-10"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-ember/25 blur-[80px]"
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.24em] text-ember">
                      <span className="h-2 w-2 rounded-full bg-ember" />
                      The inner circle
                    </p>
                  </div>

                  <AnimatePresence mode="wait" initial={false}>
                    {submittedEmail ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="pt-6"
                      >
                        <span className="grid h-14 w-14 place-items-center rounded-full bg-ember text-ink">
                          <Check className="h-6 w-6" />
                        </span>
                        <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.24em] text-ember">
                          Welcome to the club
                        </p>
                        <h3 className="mt-2 font-display text-[clamp(2.5rem,4vw,3.5rem)] uppercase leading-[0.86]">
                          You’re in.
                          <br />
                          Check your inbox.
                        </h3>
                        <p className="mt-4 text-sm leading-relaxed text-cream/65">
                          We sent a 15% welcome code to{" "}
                          <span className="font-semibold text-cream">{submittedEmail}</span>. First
                          dibs on the next small-batch drop is yours.
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedEmail("");
                            setEmail("");
                          }}
                          className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-cream/50 underline underline-offset-4 transition-colors duration-300 hover:text-ember"
                        >
                          Use a different email
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        <h3 className="mt-4 font-display text-[clamp(2.3rem,3.6vw,3.2rem)] uppercase leading-[0.88]">
                          Get on the list.
                        </h3>
                        <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/60">
                          Drop your email and we’ll send a 15% welcome code before the next batch
                          sells out. It usually does.
                        </p>

                        <form onSubmit={handleSubmit} noValidate className="mt-7">
                          <label htmlFor="heat-club-email" className="sr-only">
                            Email address
                          </label>
                          <div className="flex flex-col gap-2.5 sm:flex-row">
                            <input
                              id="heat-club-email"
                              name="email"
                              type="email"
                              inputMode="email"
                              autoComplete="email"
                              placeholder="you@example.com"
                              value={email}
                              onChange={(event) => {
                                setEmail(event.target.value);
                                if (error) setError("");
                              }}
                              aria-invalid={Boolean(error)}
                              aria-describedby={error ? "heat-club-error" : undefined}
                              className={`min-w-0 flex-1 rounded-full border bg-cream/[0.06] px-5 py-4 text-[15px] text-cream outline-none transition-colors duration-300 placeholder:text-cream/35 focus:bg-cream/[0.09] ${
                                error
                                  ? "border-ember"
                                  : "border-cream/15 focus:border-ember"
                              }`}
                            />
                            <button type="submit" className="btn btn-ember shrink-0 justify-center">
                              Claim 15%
                              <ArrowRight className="h-4 w-4" />
                            </button>
                          </div>
                          {error && (
                            <p
                              id="heat-club-error"
                              role="alert"
                              className="mt-3 pl-5 text-xs font-medium leading-relaxed text-[#ffb38a]"
                            >
                              {error}
                            </p>
                          )}
                        </form>

                        <p className="mt-4 pl-1 text-[10px] font-bold uppercase tracking-[0.16em] text-cream/40">
                          One email per drop. Unsubscribe whenever.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.3, type: "spring", stiffness: 220, damping: 18 }}
                className="pointer-events-none absolute -right-4 -top-9 z-20 hidden sm:block lg:-right-6 lg:-top-10"
              >
                <CircularBadge
                  text="15% OFF YOUR FIRST JAR • HEAT CLUB • "
                  size={104}
                  className="rounded-full bg-ink text-ember shadow-[0_18px_40px_rgba(9,8,7,0.45)] ring-1 ring-cream/10"
                >
                  <span className="font-display text-2xl leading-none text-cream">15%</span>
                </CircularBadge>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-ink/20 pt-5 text-[10px] font-bold uppercase tracking-[0.22em] text-ink/65 lg:mt-20">
          <span>No spam · Just heat</span>
          <span className="hidden sm:inline">Members get the first pour</span>
          <span>Unsubscribe anytime</span>
        </div>
      </div>
    </section>
  );
}
