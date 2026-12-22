import type { Metadata } from "next";
import { CTASection } from "@/components/home/CTASection";
import { PageHero } from "@/components/pages/PageHero";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Discover, plan, create, deliver — the four-step process Raqmi212 follows on every creative and digital project.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Our process"
        title={
          <>
            Four steps,
            <br />
            <span className="text-gradient">zero surprises.</span>
          </>
        }
        description="Every project follows the same path. It keeps expectations aligned, decisions deliberate and the final delivery exactly where it should be."
        meta={
          <ol className="flex flex-wrap items-center gap-x-8 gap-y-3 font-montserrat text-[10px] font-semibold uppercase tracking-[0.24em] text-light/50">
            {["Discover", "Plan", "Create", "Deliver"].map((step, index) => (
              <li key={step} className="flex items-center gap-3">
                <span className="text-[#5FE0FF]">0{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        }
      />

      <section className="container-x pb-24 sm:pb-32">
        <ProcessTimeline />
      </section>

      <CTASection />
    </>
  );
}
