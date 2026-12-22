"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { useGsapParallax } from "@/hooks/useGsapParallax";
import { EASE } from "@/lib/motion";
import type { Service } from "@/data/services";

function ServiceBlock({ service, index }: { service: Service; index: number }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const parallaxRef = useGsapParallax<HTMLDivElement>({ strength: 6, scale: true });
  const isReversed = index % 2 === 1;

  return (
    <article
      id={service.slug}
      className="relative scroll-mt-28 border-b border-light/10 py-16 sm:py-20 lg:py-24"
    >
      <div
        className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
          isReversed ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <Reveal>
          <div className="group relative aspect-[4/3] w-full overflow-hidden border border-light/12">
            <div ref={parallaxRef} className="absolute inset-[-6%]">
              <SmartImage
                src={service.image}
                alt={`${service.title} — service visual (placeholder)`}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
            </div>

            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(200deg,rgba(7,20,38,0.05),rgba(7,20,38,0.7))]"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              style={{
                background: `radial-gradient(75% 60% at 20% 85%, ${service.accent}33, transparent 70%)`,
              }}
            />

            <span className="absolute left-5 top-5 font-montserrat text-[11px] font-semibold tracking-[0.24em] text-cold/80">
              {service.number}
            </span>

            <span
              aria-hidden="true"
              className="absolute -bottom-6 right-4 select-none font-montserrat text-[86px] font-extrabold leading-none tracking-[-0.04em] text-transparent [-webkit-text-stroke:1px_rgba(240,243,245,0.18)] sm:text-[110px]"
            >
              {service.number}
            </span>
          </div>
        </Reveal>

        <div className={isReversed ? "lg:pr-4" : "lg:pl-4"}>
          <Reveal delay={0.06}>
            <span
              className="inline-flex h-9 items-center gap-2 border border-light/15 px-3 font-montserrat text-[10px] font-semibold uppercase tracking-[0.22em]"
              style={{ color: service.accent }}
            >
              Service {service.number}
            </span>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="display display-md mt-6 text-balance text-cold">{service.title}</h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-light/75">
              {service.short}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls={`${service.slug}-details`}
              className="group mt-8 inline-flex items-center gap-3 font-montserrat text-[11px] font-semibold uppercase tracking-[0.22em] text-cold"
            >
              {open ? "Hide service" : "View Service"}
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-light/25 transition-colors group-hover:border-cyan/60 group-hover:bg-cyan/10">
                <ChevronDown
                  className={`h-4 w-4 text-[#5FE0FF] transition-transform duration-500 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>
          </Reveal>

          <AnimatePresence initial={false}>
            {open ? (
              <motion.div
                id={`${service.slug}-details`}
                key="details"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
                className="overflow-hidden"
              >
                <p className="mt-7 max-w-xl text-[14.5px] leading-relaxed text-light/70">
                  {service.description}
                </p>

                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[13.5px] text-light/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#5FE0FF]" strokeWidth={2} />
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="group/cta mt-8 inline-flex items-center gap-2 border-b border-transparent pb-1 font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-cold transition-colors hover:border-cyan hover:text-[#5FE0FF]"
                >
                  Discuss this service
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
                </Link>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
}

export function ServiceShowcase({ services }: { services: Service[] }) {
  return (
    <div className="border-t border-light/10">
      {services.map((service, index) => (
        <ServiceBlock key={service.slug} service={service} index={index} />
      ))}
    </div>
  );
}
