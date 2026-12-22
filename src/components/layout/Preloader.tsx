"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LogoMark } from "@/components/brand/Logo";
import { EASE } from "@/lib/motion";

const WORD = ["R", "a", "q", "m", "i", "2", "1", "2"];

/**
 * Premium loading screen with an animated Raqmi212 logo.
 * Shown once per full page load, removed from the DOM afterwards.
 */
export function Preloader() {
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reduce) {
      setVisible(false);
      return;
    }

    document.body.style.overflow = "hidden";
    const duration = 1600;
    const start = performance.now();
    let frame = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // easeOutCubic so the bar decelerates into 100%
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        timeout = setTimeout(() => setVisible(false), 260);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      document.body.style.overflow = "";
    };
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-night"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", opacity: 0.98 }}
          transition={{ duration: 0.85, ease: EASE }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_50%,rgba(23,75,104,0.55),transparent_70%)]" />

          <div className="relative flex flex-col items-center">
            <div className="relative">
              <span className="absolute inset-0 rounded-full border border-cyan/30 animate-pulse-ring" />
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <LogoMark className="h-20 w-20 sm:h-24 sm:w-24" />
              </motion.div>
            </div>

            <div className="mt-8 flex items-baseline overflow-hidden">
              {WORD.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.25 + index * 0.045 }}
                  className={`font-montserrat text-[26px] font-extrabold tracking-[-0.02em] sm:text-[32px] ${
                    index >= 5 ? "text-[#5FE0FF]" : "text-cold"
                  }`}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="mt-3 font-montserrat text-[9px] font-semibold uppercase tracking-[0.42em] text-light/60"
            >
              Think. Create. Connect.
            </motion.p>

            <div className="mt-10 h-px w-[220px] overflow-hidden bg-light/15 sm:w-[300px]">
              <div
                className="h-full bg-[linear-gradient(90deg,#174B68,#5FE0FF)] transition-[width] duration-150 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="mt-4 font-montserrat text-[10px] font-semibold tracking-[0.3em] text-light/45">
              {String(progress).padStart(3, "0")}
            </span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
