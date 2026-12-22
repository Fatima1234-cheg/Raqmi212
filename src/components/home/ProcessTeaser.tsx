import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/data/about";

export function ProcessTeaser() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          eyebrow="How we work"
          title="A simple, four-step process."
          description="No black boxes. Every project follows the same clear path from first conversation to final delivery."
          align="center"
        />

        <div className="mt-16 grid gap-px overflow-hidden border border-light/10 bg-light/10 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08} className="h-full">
              <div className="group relative h-full bg-night p-7 transition-colors duration-500 hover:bg-[#0B1F35] sm:p-8">
                <span className="font-montserrat text-[13px] font-semibold tracking-[0.2em] text-[#5FE0FF]/70">
                  {step.number}
                </span>

                <h3 className="mt-6 font-montserrat text-[21px] font-bold text-cold">
                  {step.title}
                </h3>

                <p className="mt-3 text-[13.5px] leading-relaxed text-light/65">
                  {step.description}
                </p>

                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[2px] w-0 bg-[linear-gradient(90deg,#5FE0FF,#174B68)] transition-all duration-700 group-hover:w-full"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12 flex justify-center">
            <Link
              href="/process"
              className="group inline-flex items-center gap-3 font-montserrat text-[11px] font-semibold uppercase tracking-[0.22em] text-cold"
            >
              See the full process
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-light/25 transition-colors group-hover:border-cyan/60 group-hover:bg-cyan/10">
                <ArrowUpRight className="h-4 w-4 text-[#5FE0FF]" />
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
