import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/work/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { projects } from "@/data/projects";

const featured = [projects[0], projects[2], projects[4]];

/** Home selection: one lead project + two supporting projects. */
export function WorkPreview() {
  const [lead, ...rest] = featured;

  return (
    <section className="relative overflow-hidden border-y border-light/10 bg-[#050E1A] py-24 sm:py-32">
      <div className="pointer-events-none absolute -right-32 top-10 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(56,198,242,0.16),transparent_70%)] blur-3xl" />

      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Work we are
                <br />
                proud to show.
              </>
            }
            description="A first look at the kind of projects we take on. Demo visuals are placeholders — our real project files drop straight into the same layout."
          />

          <Reveal delay={0.15}>
            <Link
              href="/work"
              className="group inline-flex items-center gap-3 font-montserrat text-[11px] font-semibold uppercase tracking-[0.22em] text-cold"
            >
              Explore our work
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-light/25 transition-colors group-hover:border-cyan/60 group-hover:bg-cyan/10">
                <ArrowUpRight className="h-4 w-4 text-[#5FE0FF]" />
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <ProjectCard project={lead} index={0} ratio="aspect-[16/11]" />

          <div className="flex flex-col gap-10">
            {rest.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index + 1}
                ratio="aspect-[16/11]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
