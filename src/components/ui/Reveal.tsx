"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { EASE } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Delay in seconds. */
  delay?: number;
  /** Vertical travel in pixels. */
  y?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
};

/**
 * Scroll-triggered reveal. Collapses to a plain fade (no travel) when the user
 * asked for reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 30,
  duration = 0.75,
  once = true,
  amount = 0.25,
}: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: reduce ? 0.2 : duration, ease: EASE, delay: reduce ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}
