"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { EASE } from "@/lib/motion";
import { processSteps } from "@/data/about";

const directions = [
  "Transforming a first conversation into a clear, shared objective.",
  "Committing to a creative direction before production starts.",
  "Working in visible steps, with feedback built into the process.",
  "Handing over clean files, plus whatever the launch needs next.",
];

export function ProcessTimeline() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLSpanElement | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const line = lineRef.current;
    const track = trackRef.current;
    if (!line || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      line.style.transform = "scaleY(1)";
      return;
    }

    let context: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const [gsapModule, scrollTriggerModule] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      const gsap = gsapModule.default ?? gsapModule;
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      context = gsap.context(() => {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: track,
              start: "top 72%",
              end: "bottom 66%",
              scrub: 0.4,
            },
          }
        );
      }, track);
    })();

    return () => {
      cancelled = true;
      context?.revert();
    };
  }, []);

  return (
    <div ref={trackRef} className="relative">
      <span
        aria-hidden="true"
        className="absolute left-[19px] top-0 h-full w-px bg-light/12 lg:left-1/2 lg:-translate-x-1/2"
      >
        <span
          ref={lineRef}
          className="absolute inset-0 origin-top bg-[linear-gradient(180deg,#5FE0FF,#174B68)]"
        />
      </span>

      <ol className="relative flex flex-col gap-16 lg:gap-24">
        {processSteps.map((step, index) => {
          const isRight = index % 2 === 1;

          return (
            <li key={step.number} className="relative pl-14 lg:pl-0">
              <span
                aria-hidden="true"
                className="absolute left-[11px] top-2 flex h-4 w-4 items-center justify-center rounded-full border border-cyan/50 bg-night lg:left-1/2 lg:-translate-x-1/2"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="h-2 w-2 rounded-full bg-[#5FE0FF]"
                />
              </span>

              <div
                className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-20 ${
                  isRight ? "" : ""
                }`}
              >
                <Reveal className={isRight ? "lg:order-2" : "lg:order-1 lg:text-right"}>
                  <div>
                    <span className="font-montserrat text-[13px] font-semibold tracking-[0.3em] text-[#5FE0FF]/75">
                      {step.number}
                    </span>
                    <h2 className="display display-md mt-4 text-cold">{step.title}</h2>
                    <p
                      className={`mt-4 max-w-md text-[15px] leading-relaxed text-light/72 ${
                        isRight ? "" : "lg:ml-auto"
                      }`}
                    >
                      {step.description}
                    </p>
                    <p
                      className={`mt-3 max-w-md text-[13.5px] italic leading-relaxed text-light/50 ${
                        isRight ? "" : "lg:ml-auto"
                      }`}
                    >
                      {directions[index]}
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.08} className={isRight ? "lg:order-1" : "lg:order-2"}>
                  <ul className="flex flex-col gap-3 border border-light/10 bg-deep/20 p-6 sm:p-7">
                    {step.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center justify-between gap-4 border-b border-light/8 pb-3 text-[13.5px] text-light/75 last:border-0 last:pb-0"
                      >
                        <span>{point}</span>
                        <span className="h-1 w-1 rounded-full bg-[#5FE0FF]/70" />
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
