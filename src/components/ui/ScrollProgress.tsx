"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin cyan reading-progress bar pinned under the header. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left bg-[linear-gradient(90deg,#174B68,#5FE0FF,#A8C7D5)]"
    />
  );
}
