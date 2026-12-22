import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MoroccanPattern } from "@/components/ui/MoroccanPattern";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
};

/** Shared inner-page hero with a cinematic blue backdrop. */
export function PageHero({ eyebrow, title, intro, children }: PageHeroProps) {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden pb-16 pt-[calc(var(--nav-h)+4rem)] lg:pb-20 lg:pt-[calc(var(--nav-h)+6rem)]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 right-[-8%] h-96 w-96 rounded-full bg-electric/10 blur-[130px] animate-pulse-soft" />
        <div className="absolute bottom-[-30%] left-[-6%] h-80 w-80 rounded-full bg-steel/15 blur-[120px]" />
      </div>
      <MoroccanPattern className="pointer-events-none absolute inset-0 opacity-[0.05]" />

      <div className="shell relative">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3"
        >
          <span className="h-px w-10 bg-electric/60" />
          <span className="eyebrow">{eyebrow}</span>
        </motion.div>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="mt-6 display-lg max-w-4xl"
        >
          {title}
        </motion.h1>

        {intro ? (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="lead mt-6 max-w-2xl"
          >
            {intro}
          </motion.p>
        ) : null}

        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </section>
  );
}
