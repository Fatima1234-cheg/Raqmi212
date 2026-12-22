import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { useI18n } from "@/i18n/LanguageProvider";

/** Five-step animated timeline (Discover → Connect). */
export function ProcessTimeline() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <Section id="process" className="bg-[#060f1c]">
      <Container>
        <SectionHeading eyebrow={t.process.eyebrow} title={t.process.title} intro={t.process.intro} />

        <div ref={ref} className="relative mt-16 ps-8 sm:ps-0">
          {/* Timeline rail */}
          <div className="absolute inset-y-0 start-[7px] w-px bg-lightblue/15 sm:start-1/2 sm:-translate-x-1/2" />
          {!reduce ? (
            <motion.div
              style={{ scaleY }}
              className="absolute inset-y-0 start-[7px] w-px origin-top bg-gradient-to-b from-electric via-cyan to-steel sm:start-1/2 sm:-translate-x-1/2"
            />
          ) : null}

          <ol className="space-y-12 sm:space-y-16">
            {t.process.steps.map((step, index) => {
              const left = index % 2 === 0;
              return (
                <li key={step.title} className="relative sm:grid sm:grid-cols-2 sm:gap-12">
                  <span className="absolute -start-8 top-1.5 grid h-4 w-4 place-items-center sm:start-1/2 sm:-translate-x-1/2">
                    <span className="h-4 w-4 rounded-full border border-electric/50 bg-midnight" />
                    <span className="absolute h-1.5 w-1.5 rounded-full bg-electric" />
                  </span>

                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className={`glass rounded-3xl p-6 sm:p-7 ${
                      left ? "sm:col-start-1 sm:text-end" : "sm:col-start-2"
                    }`}
                  >
                    <span className="font-display text-3xl font-extrabold text-electric/40">
                      0{index + 1}
                    </span>
                    <h3 className="mt-3 display-sm">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-lightblue/70">{step.text}</p>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
