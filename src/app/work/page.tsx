import type { Metadata } from "next";
import { CTASection } from "@/components/home/CTASection";
import { MarqueeBand } from "@/components/home/MarqueeBand";
import { PageHero } from "@/components/pages/PageHero";
import { PortfolioGrid } from "@/components/work/PortfolioGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Selected projects across web development, branding & graphic design, social media, invitations and business cards.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={
          <>
            Projects, visuals
            <br />
            and <span className="text-gradient">craft.</span>
          </>
        }
        description="Filter by discipline to see the kind of work we take on. Every entry below uses replaceable visuals, so our real projects drop straight into this layout."
        meta={
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4 font-montserrat text-[10px] font-semibold uppercase tracking-[0.24em] text-light/50">
            <span>{projects.length} demo projects</span>
            <span className="hidden h-3 w-px bg-light/20 sm:block" />
            <span>5 disciplines</span>
            <span className="hidden h-3 w-px bg-light/20 sm:block" />
            <span>Replaceable visuals</span>
          </div>
        }
      />

      <section className="container-x pb-24 pt-4 sm:pb-32">
        <PortfolioGrid />
      </section>

      <MarqueeBand />
      <CTASection />
    </>
  );
}
