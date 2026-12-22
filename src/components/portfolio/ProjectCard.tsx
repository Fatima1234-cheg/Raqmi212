import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SmartImage } from "@/components/ui/SmartImage";
import type { Project } from "@/data/projects";
import { useI18n } from "@/i18n/LanguageProvider";

type ProjectCardProps = {
  project: Project;
  /** Visual weight inside an asymmetric grid. */
  size?: "tall" | "wide" | "square";
  priority?: boolean;
};

const ratioBySize = {
  tall: "aspect-[4/5]",
  wide: "aspect-[16/10]",
  square: "aspect-square",
} as const;

export function ProjectCard({ project, size = "wide", priority = false }: ProjectCardProps) {
  const { t, pick } = useI18n();
  const reduce = useReducedMotion();

  return (
    <motion.article
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <Link to={`/portfolio/${project.slug}`} className="block">
        <div className="relative overflow-hidden rounded-3xl border border-lightblue/12">
          <SmartImage
            src={project.cover}
            alt={`${project.title} — ${pick(project.tagline)}`}
            ratio={ratioBySize[size]}
            priority={priority}
            imgClassName="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight via-midnight/25 to-transparent opacity-90" />

          <span className="absolute start-4 top-4 rounded-full border border-electric/40 bg-midnight/70 px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-electric backdrop-blur">
            {t.common.concept}
          </span>

          <span className="absolute end-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-electric text-midnight opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:-translate-y-0.5">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <span className="eyebrow">{t.portfolio.filters[project.category]}</span>
            <h3 className="mt-2 display-sm">{project.title}</h3>
            <p className="mt-1 line-clamp-2 max-w-md text-sm text-lightblue/70">
              {pick(project.tagline)}
            </p>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
