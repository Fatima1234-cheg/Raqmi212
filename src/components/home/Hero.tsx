"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";
import { EASE, maskUp, staggerParent } from "@/lib/motion";
import { site } from "@/lib/site";
import { services } from "@/data/services";

function Word({ children, className }: { children: string; className?: string }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
      <motion.span variants={maskUp} className={`inline-block ${className ?? ""}`}>
        {children}
        <span className="inline-block w-[0.22em]" />
      </motion.span>
    </span>
  );
}

const floatingLabels = services.map((service) => service.title);

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 sm:pt-36">
      <AnimatedBackground />

      <div className="container-x relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="inline-flex items-center gap-3 rounded-full border border-light/15 bg-deep/30 px-4 py-2 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#5FE0FF] opacity-70 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5FE0FF]" />
              </span>
              <span className="font-montserrat text-[10px] font-semibold uppercase tracking-[0.26em] text-light/75">
                Creative Digital Agency · {site.location}
              </span>
            </motion.span>

            <motion.h1
              variants={staggerParent(0.075, 0.18)}
              initial="hidden"
              animate="show"
              className="display display-xl mt-8 text-cold"
            >
              <span className="block">
                <Word>Your</Word>
                <Word>Digital</Word>
                <Word>Presence.</Word>
              </span>
              <span className="mt-1 block text-gradient">
                <Word>Reimagined.</Word>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.75 }}
              className="mt-8 max-w-xl text-[15px] leading-relaxed text-light/80 sm:text-[17px]"
            >
              We transform ideas into meaningful digital experiences through creativity, design and
              technology.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <Link href="/contact" className="btn-primary group w-full sm:w-auto">
                Let&apos;s Start a Project
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link href="/work" className="btn-outline group w-full sm:w-auto">
                Explore Our Work
                <Sparkles className="h-4 w-4 text-[#5FE0FF]" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.15 }}
              className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-6"
            >
              <ScrollIndicator />
              <p className="font-inter text-[15px]" dir="rtl" lang="ar">
                <span className="text-light/85">{site.message}</span>
              </p>
            </motion.div>
          </div>

          {/* Visual composition ------------------------------------ */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}
            className="relative mx-auto hidden aspect-square w-full max-w-[460px] lg:block"
          >
            <div
              aria-hidden="true"
              className="absolute inset-[6%] rounded-full bg-[conic-gradient(from_120deg,rgba(95,224,255,0.35),rgba(23,75,104,0.15),rgba(95,224,255,0.35))] blur-2xl animate-[spin_26s_linear_infinite]"
            />
            <div className="absolute inset-[10%] rounded-full border border-light/12" />
            <div className="absolute inset-[18%] rounded-full border border-dashed border-cyan/20 animate-[spin_48s_linear_infinite_reverse]" />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {!reduce ? (
                  <span className="absolute inset-0 rounded-full border border-cyan/25 animate-pulse-ring" />
                ) : null}
                <LogoMark className="h-40 w-40 animate-float-slow drop-shadow-[0_25px_60px_rgba(34,195,240,0.35)]" />
              </div>
            </div>

            {floatingLabels.map((label, index) => {
              const positions = [
                "left-0 top-[14%]",
                "right-[-4%] top-[30%]",
                "left-[-6%] bottom-[26%]",
                "right-[2%] bottom-[12%]",
                "left-[24%] bottom-[-2%]",
              ];
              return (
                <motion.span
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.8 + index * 0.12 }}
                  className={`absolute ${positions[index]} glass rounded-full px-4 py-2 font-montserrat text-[10px] font-semibold uppercase tracking-[0.18em] text-light/80`}
                  style={{ animation: `float-slow ${9 + index}s ease-in-out infinite`, animationDelay: `-${index * 1.2}s` }}
                >
                  {label}
                </motion.span>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
