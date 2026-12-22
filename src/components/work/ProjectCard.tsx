"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { EASE } from "@/lib/motion";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index?: number;
  priority?: boolean;
  /** When provided, "View Project" opens a case study instead of navigating. */
  onOpen?: (project: Project) => void;
  /** Aspect ratio of the media block. */
  ratio?: string;
};

export function ProjectCard({
  project,
  index = 0,
  priority = false,
  onOpen,
  ratio = "aspect-[4/3]",
}: ProjectCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      id={project.id}
      initial={{ opacity: 0, y: reduce ? 0 : 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: EASE, delay: reduce ? 0 : (index % 3) * 0.08 }}
      className="group relative flex h-full flex-col"
    >
      <div
        className={`relative ${ratio} w-full overflow-hidden border border-light/12 bg-deep/40`}
      >
        <SmartImage
          src={project.image}
          alt={`${project.title} — ${project.categoryLabel}`}
          priority={priority}
          className="scale-[1.01] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,20,38,0.05)_35%,rgba(7,20,38,0.82)_100%)] transition-opacity duration-500 group-hover:opacity-90"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(70%_60%_at_80%_10%,rgba(95,224,255,0.22),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />

        <span className="absolute left-4 top-4 inline-flex items-center gap-2 border border-light/20 bg-night/60 px-3 py-1.5 font-montserrat text-[9.5px] font-semibold uppercase tracking-[0.2em] text-light/80 backdrop-blur-md">
          {project.categoryLabel}
        </span>

        <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 font-montserrat text-[10px] font-semibold uppercase tracking-[0.22em] text-cold opacity-0 transition-all duration-500 group-hover:opacity-100">
          {onOpen ? "Case study" : "View project"}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-montserrat text-[20px] font-bold leading-tight text-cold transition-colors duration-300 group-hover:text-[#5FE0FF] sm:text-[22px]">
            {project.title}
          </h3>
          <span className="pt-1 font-montserrat text-[11px] font-semibold tracking-[0.2em] text-light/35">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <p className="mt-2 max-w-md text-[13.5px] leading-relaxed text-light/65">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-light/12 px-3 py-1 text-[10.5px] tracking-wide text-light/60"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex-1" />

        {onOpen ? (
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="group/btn inline-flex w-fit items-center gap-2 border-b border-transparent pb-1 font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-cold transition-colors hover:border-cyan hover:text-[#5FE0FF]"
          >
            View Project
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </button>
        ) : (
          <Link
            href={`/work#${project.id}`}
            className="group/btn inline-flex w-fit items-center gap-2 border-b border-transparent pb-1 font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-cold transition-colors hover:border-cyan hover:text-[#5FE0FF]"
          >
            View Project
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </Link>
        )}
      </div>
    </motion.article>
  );
}
