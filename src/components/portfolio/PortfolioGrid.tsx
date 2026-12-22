import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Info } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
import {
  projectFilters,
  publishedProjects,
  type ProjectFilter,
} from "@/data/projects";
import { useI18n } from "@/i18n/LanguageProvider";

const layoutPattern = [
  { className: "lg:col-span-7", size: "wide" as const },
  { className: "lg:col-span-5", size: "tall" as const },
  { className: "lg:col-span-6", size: "tall" as const },
  { className: "lg:col-span-6", size: "wide" as const },
  { className: "lg:col-span-5", size: "square" as const },
  { className: "lg:col-span-7", size: "square" as const },
];

export function PortfolioGrid() {
  const { t } = useI18n();
  const [searchParams, setSearchParams] = useSearchParams();
  const reduce = useReducedMotion();

  const categoryParam = searchParams.get("category") as ProjectFilter | null;
  const filter: ProjectFilter =
    categoryParam && projectFilters.includes(categoryParam)
      ? categoryParam
      : "all";

  const setFilter = (next: ProjectFilter) => {
    if (next === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", next);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const visible = useMemo(
    () =>
      filter === "all"
        ? publishedProjects
        : publishedProjects.filter((project) => project.category === filter),
    [filter]
  );

  const hasHiddenInFilter =
    visible.length === 0 &&
    filter !== "all" &&
    publishedProjects.length > 0;

  return (
    <div>
      <div
        role="tablist"
        aria-label={t.portfolio.eyebrow}
        className="flex flex-wrap gap-2"
      >
        {projectFilters.map((key) => {
          const active = filter === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(key)}
              className={`relative rounded-full border px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
                active
                  ? "border-transparent text-midnight"
                  : "border-lightblue/20 text-lightblue/75 hover:border-electric/45 hover:text-cool"
              }`}
            >
              {active && !reduce ? (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-electric"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              ) : null}
              {active && reduce ? (
                <span className="absolute inset-0 rounded-full bg-electric" />
              ) : null}
              <span className="relative">{t.portfolio.filters[key]}</span>
            </button>
          );
        })}
      </div>

      {visible.length > 0 ? (
        <motion.div
          layout={!reduce}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => {
              const pattern = layoutPattern[index % layoutPattern.length];
              return (
                <motion.div
                  key={project.slug}
                  layout={!reduce}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                  className={pattern.className}
                >
                  <ProjectCard
                    project={project}
                    size={pattern.size}
                    priority={index < 2}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      ) : null}

      {hasHiddenInFilter ? (
        <div className="glass mt-12 flex items-start gap-4 rounded-3xl p-6">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-electric"
            aria-hidden="true"
          />
          <div>
            <p className="font-display text-sm font-semibold text-cool">
              {t.portfolio.emptyTitle}
            </p>
            <p className="mt-1 text-sm text-lightblue/70">
              {t.portfolio.emptyText}
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}