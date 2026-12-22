import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ValuesGrid } from "@/components/about/ValuesGrid";
import { CTASection } from "@/components/home/CTASection";
import { MarqueeBand } from "@/components/home/MarqueeBand";
import { PageHero } from "@/components/pages/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { capabilities } from "@/data/about";
import { img } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Raqmi212 — creativity meets digital innovation. A Moroccan creative digital agency helping brands build a coherent, modern digital presence.",
  alternates: { canonical: "/about" },
};

const helpPoints = [
  {
    title: "A presence that looks professional",
    text: "Structure, typography and imagery aligned with what the brand actually is — on the web and in print.",
  },
  {
    title: "Consistency across platforms",
    text: "One visual language used everywhere, so social media, website and stationery feel like the same brand.",
  },
  {
    title: "Built for every screen",
    text: "Responsive by default, with readable layouts and clear actions on phone, tablet and desktop.",
  },
];

const studioPortrait = img(
  "Creative designer working on brand identity layouts on a laptop in a dark modern studio, deep blue ambient light, printed logo sheets and colour swatches on the desk, cinematic editorial photography",
  "portrait_4_3"
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Creativity Meets
            <br />
            <span className="text-gradient">Digital Innovation.</span>
          </>
        }
        description="We are Raqmi212, a creative digital agency based in Morocco. We work with businesses and brands to design a presence that is coherent, modern and genuinely theirs."
        meta={
          <p className="font-inter text-[16px] text-light/80" dir="rtl" lang="ar">
            {site.message}
          </p>
        }
      />

      <section className="container-x pb-24 sm:pb-32">
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title="An agency built around the work itself."
              description="Raqmi212 started from a simple idea: good design should solve something. We combine creative direction, graphic design and front-end development so a brand is treated as one coherent project instead of a pile of disconnected files."
            />

            <Reveal delay={0.16}>
              <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-light/70">
                We believe in clear briefs, honest timelines and visible progress. Whether it is a
                logo, a full identity, a social content system or a website, the method stays the
                same: understand first, design with intent, then deliver something that can be used
                immediately.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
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

            <Reveal delay={0.28}>
              <Link
                href="/work"
                className="group mt-10 inline-flex items-center gap-3 font-montserrat text-[11px] font-semibold uppercase tracking-[0.22em] text-cold"
              >
                See our work
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-light/25 transition-colors group-hover:border-cyan/60 group-hover:bg-cyan/10">
                  <ArrowUpRight className="h-4 w-4 text-[#5FE0FF]" />
                </span>
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-light/12">
              <SmartImage
                src={studioPortrait}
                alt="Raqmi212 design work in the studio — placeholder visual"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,20,38,0.1),rgba(7,20,38,0.7))]"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-montserrat text-[10px] font-semibold uppercase tracking-[0.3em] text-light/60">
                  {site.location}
                </p>
                <p className="mt-3 font-montserrat text-[19px] font-bold leading-snug text-cold">
                  Design, development and direction — under one roof.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative border-y border-light/10 bg-[#050E1A] py-24 sm:py-32">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our values"
            title="Four principles we do not negotiate."
            description="They are not slogans — they are the filters every project passes through before it reaches a client."
          />
          <div className="mt-16">
            <ValuesGrid />
          </div>
        </div>
      </section>

      <section className="container-x py-24 sm:py-32">
        <SectionHeading
          eyebrow="How we help"
          title="What a brand actually gets."
          description="Practical outcomes, not vague promises."
        />

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {helpPoints.map((point, index) => (
            <Reveal key={point.title} delay={index * 0.08}>
              <div className="group border-t border-light/12 pt-6">
                <span className="font-montserrat text-[11px] font-semibold tracking-[0.3em] text-[#5FE0FF]/70">
                  0{index + 1}
                </span>
                <h3 className="mt-5 font-montserrat text-[19px] font-bold leading-snug text-cold">
                  {point.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-light/65">{point.text}</p>
                <span
                  aria-hidden="true"
                  className="mt-6 block h-px w-10 bg-cyan/50 transition-all duration-700 group-hover:w-full"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <MarqueeBand />
      <CTASection />
    </>
  );
}
