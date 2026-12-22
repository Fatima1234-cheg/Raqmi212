"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { useGsapParallax } from "@/hooks/useGsapParallax";
import { capabilities, values } from "@/data/about";
import { img } from "@/lib/images";

const studioImage = img(
  "Creative design studio desk from above, dark navy surface, tablet with brand mockups, printed logo sheets, colour swatches in blue tones, minimal premium workspace, cinematic lighting",
  "portrait_4_3"
);

export function AboutTeaser() {
  const parallaxRef = useGsapParallax<HTMLDivElement>({ strength: 8, scale: true });

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(23,75,104,0.5),transparent_70%)] blur-3xl" />

      <div className="container-x relative">
        <div className="grid gap-16 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <Reveal>
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-light/12">
              <div ref={parallaxRef} className="absolute inset-[-8%]">
                <SmartImage
                  src={studioImage}
                  alt="Raqmi212 studio work in progress — placeholder visual"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,20,38,0.1),rgba(7,20,38,0.75))]"
              />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-montserrat text-[10px] font-semibold uppercase tracking-[0.3em] text-light/60">
                  Our approach
                </p>
                <p className="mt-3 max-w-sm font-montserrat text-[19px] font-bold leading-snug text-cold">
                  Design decisions first, decoration never.
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="eyebrow inline-flex items-center gap-3">
                <span className="h-px w-8 bg-cyan/60" />
                About Raqmi212
              </span>
            </Reveal>

            <Reveal delay={0.05}>
              <h2 className="display display-lg mt-6 text-balance text-cold">
                A creative studio built on{" "}
                <span className="text-gradient">ideas that work.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-light/75">
                We are a Moroccan agency working at the meeting point of creativity, design and
                technology. We help brands build a digital presence that is coherent, current and
                unmistakably theirs — from the first sketch to the final deployed page.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {values.map((value, index) => (
                <Reveal key={value.title} delay={0.12 + index * 0.06}>
                  <div className="group border-t border-light/12 pt-5">
                    <div className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#5FE0FF] transition-transform duration-500 group-hover:scale-150" />
                      <h3 className="font-montserrat text-[15px] font-bold text-cold">
                        {value.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-light/60">
                      {value.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.28}>
              <div className="mt-10 flex flex-wrap gap-2">
                {capabilities.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-light/12 px-3.5 py-1.5 text-[11.5px] text-light/65"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.34}>
              <Link
                href="/about"
                className="group mt-10 inline-flex items-center gap-3 font-montserrat text-[11px] font-semibold uppercase tracking-[0.22em] text-cold"
              >
                More about us
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-light/25 transition-colors group-hover:border-cyan/60 group-hover:bg-cyan/10">
                  <ArrowUpRight className="h-4 w-4 text-[#5FE0FF]" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
