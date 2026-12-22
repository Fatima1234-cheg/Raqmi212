import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MousePointerClick } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { MoroccanPattern } from "@/components/ui/MoroccanPattern";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { useI18n } from "@/i18n/LanguageProvider";

/** Layered, slow-drifting digital waves behind the hero. */
function Waves({ animate }: { animate: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="absolute inset-x-0 bottom-0 h-[62%] w-full"
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wave-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#174B68" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#071426" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="wave-b" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38E1FF" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#397D98" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#071426" stopOpacity="0" />
          </linearGradient>
        </defs>

        <motion.path
          fill="url(#wave-a)"
          initial={false}
          animate={animate ? { y: [0, -18, 0] } : undefined}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          d="M0 360 C 240 300 360 430 600 380 C 840 330 960 460 1200 400 C 1320 372 1400 396 1440 380 L1440 600 L0 600 Z"
        />
        <motion.path
          fill="url(#wave-b)"
          initial={false}
          animate={animate ? { y: [0, 16, 0] } : undefined}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          d="M0 440 C 260 380 420 500 680 450 C 940 400 1100 520 1440 440 L1440 600 L0 600 Z"
        />
      </svg>

      {/* Cinematic blue lighting */}
      <div className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-electric/12 blur-[130px] animate-pulse-soft" />
      <div className="absolute bottom-[-15%] left-[-5%] h-[420px] w-[420px] rounded-full bg-steel/20 blur-[120px]" />
    </div>
  );
}

/** Floating service labels orbiting the hero copy. */
function FloatingChips({ animate }: { animate: boolean }) {
  const { pick } = useI18n();
  const chips = [
    { label: pick(services[0].title), top: "18%", side: "right-[4%]", delay: 0.6 },
    { label: pick(services[2].title), top: "52%", side: "right-[10%]", delay: 0.8 },
    { label: pick(services[3].title), top: "78%", side: "right-[2%]", delay: 1 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 hidden xl:block" aria-hidden="true">
      {chips.map((chip) => (
        <motion.span
          key={chip.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: chip.delay, duration: 0.7 }}
          style={{ top: chip.top }}
          className={`absolute ${chip.side}`}
        >
          <span
            className={`glass inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-cool/80 ${
              animate ? "animate-float" : ""
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-electric" />
            {chip.label}
          </span>
        </motion.span>
      ))}
    </div>
  );
}

export function Hero() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const animate = !reduce;

  const words = t.hero.line2.split(" ");
  const stagger = 0.06;

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-[var(--nav-h)]">
      <Waves animate={animate} />
      <MoroccanPattern className="pointer-events-none absolute inset-0 opacity-[0.045]" />
      <FloatingChips animate={animate} />

      <div className="shell relative z-10 py-20">
        <motion.div
          initial={animate ? { opacity: 0, y: 14 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3"
        >
          <span className="h-px w-10 bg-electric/60" />
          <span className="eyebrow">{t.hero.eyebrow}</span>
        </motion.div>

        <h1 className="mt-7 display-xl max-w-[15ch]">
          <motion.span
            className="block"
            initial={animate ? { opacity: 0, y: 22 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            {t.hero.line1}
          </motion.span>
          <span className="mt-2 block">
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className="inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block bg-gradient-to-r from-[#79E8FF] via-electric to-steel bg-clip-text text-transparent"
                  initial={animate ? { y: "110%" } : false}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.8,
                    delay: 0.28 + index * stagger,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {word}&nbsp;
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <motion.p
          dir="rtl"
          lang="ar"
          className="mt-6 font-arabic text-xl text-lightblue/90 sm:text-2xl"
          initial={animate ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          {t.hero.arabic}
        </motion.p>

        <motion.p
          className="lead mt-6 max-w-2xl"
          initial={animate ? { opacity: 0, y: 16 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          {t.hero.description}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          initial={animate ? { opacity: 0, y: 16 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.95 }}
        >
          <Button to="/portfolio" variant="primary">
            {t.hero.ctaPrimary}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button to="/contact" variant="ghost">
            <MousePointerClick className="h-4 w-4 text-electric" aria-hidden="true" />
            {t.hero.ctaSecondary}
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="font-display text-[10px] font-semibold uppercase tracking-label text-lightblue/50">
          {t.common.scroll}
        </span>
        <span className="relative grid h-9 w-[22px] place-items-start rounded-full border border-lightblue/25 pt-1.5">
          <span className="h-2 w-1 rounded-full bg-electric animate-scroll-dot" />
        </span>
      </div>

      <span className="sr-only">
        <Link to="/contact">{site.email}</Link>
      </span>
    </section>
  );
}
