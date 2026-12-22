"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

/**
 * Home services preview: an editorial list where each row reveals its own
 * visual on hover. Asymmetric by design — no card grid.
 */
export function ServicesPreview() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Five disciplines,
                <br />
                one creative standard.
              </>
            }
            description="From brand identity to full digital presence — each service is handled with the same attention to structure, typography and detail."
          />

          <Reveal delay={0.15}>
            <Link
              href="/services"
              className="group inline-flex items-center gap-3 font-montserrat text-[11px] font-semibold uppercase tracking-[0.22em] text-cold"
            >
              All services
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-light/25 transition-colors group-hover:border-cyan/60 group-hover:bg-cyan/10">
                <ArrowUpRight className="h-4 w-4 text-[#5FE0FF]" />
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 border-t border-light/10">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.05}>
              <Link
                href={`/services#${service.slug}`}
                className="group relative flex items-center gap-6 overflow-hidden border-b border-light/10 py-7 pl-0 pr-2 transition-[padding,background-color] duration-500 hover:bg-[linear-gradient(90deg,rgba(23,75,104,0.35),transparent_70%)] sm:py-9 lg:pl-5"
              >
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-px w-0 bg-[linear-gradient(90deg,#5FE0FF,transparent)] transition-all duration-700 group-hover:w-full"
                />

                <span className="w-10 shrink-0 font-montserrat text-[12px] font-semibold tracking-[0.18em] text-light/40 transition-colors duration-500 group-hover:text-[#5FE0FF]">
                  {service.number}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block font-montserrat text-[22px] font-bold leading-tight text-cold transition-transform duration-500 group-hover:translate-x-1 sm:text-[28px] lg:text-[32px]">
                    {service.title}
                  </span>
                  <span className="mt-2 block max-w-xl text-[13.5px] leading-relaxed text-light/60">
                    {service.short}
                  </span>
                </span>

                <span className="hidden shrink-0 items-center gap-2 font-montserrat text-[10px] font-semibold uppercase tracking-[0.22em] text-light/45 transition-colors duration-500 group-hover:text-cold lg:flex">
                  View service
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>

                <span className="pointer-events-none relative ml-2 hidden h-[76px] w-[120px] shrink-0 overflow-hidden border border-light/12 opacity-0 transition-all duration-500 group-hover:opacity-100 lg:block xl:h-[86px] xl:w-[140px]">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
