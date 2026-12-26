"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";

type CursorVariant = "default" | "hover" | "drag";

export default function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 520, damping: 42, mass: 0.45 });
  const springY = useSpring(y, { stiffness: 520, damping: 42, mass: 0.45 });

  const [variant, setVariant] = useState<CursorVariant>("default");
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = event.target as Element | null;
      if (!target || typeof target.closest !== "function") {
        setVariant("default");
        return;
      }
      if (target.closest("a, button, input, textarea, select, label, [data-cursor='hover']")) {
        setVariant("hover");
        return;
      }
      setVariant(target.closest("[data-cursor='drag']") ? "drag" : "default");
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("pointermove", handleMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handleLeave);
    document.documentElement.addEventListener("pointerenter", handleEnter);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.documentElement.removeEventListener("pointerleave", handleLeave);
      document.documentElement.removeEventListener("pointerenter", handleEnter);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringSize = variant === "default" ? 24 : variant === "hover" ? 52 : 78;
  const dotSize = variant === "default" ? 4 : variant === "hover" ? 6 : 0;

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      className="pointer-events-none fixed left-0 top-0 z-[300]"
      aria-hidden="true"
    >
      <div className="relative flex h-0 w-0 items-center justify-center">
        <motion.div
          className="flex shrink-0 items-center justify-center rounded-full border border-white mix-blend-difference"
          animate={{ width: ringSize, height: ringSize }}
          transition={{ type: "spring", stiffness: 360, damping: 26, mass: 0.45 }}
        >
          <motion.span
            className="block rounded-full bg-white"
            animate={{ width: dotSize, height: dotSize }}
            transition={{ duration: 0.2 }}
          />
        </motion.div>

        <AnimatePresence>
          {variant === "drag" && (
            <motion.span
              key="drag-label"
              initial={{ opacity: 0, x: -6, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -6, scale: 0.9 }}
              transition={{ duration: 0.18 }}
              className="absolute left-11 top-4 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.22em] text-cream shadow-lg"
            >
              Drag to spin
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
