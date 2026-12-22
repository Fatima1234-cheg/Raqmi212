import { useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Info } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
import { ProjectLightbox } from "./ProjectLightbox";
import {
  projectFilters,
  publishedProjects,
  type Project,
  type ProjectFilter,
} from "@/data/projects";
import { useI18n } from "@/i18n/LanguageProvider";

const filterIcons: Record<ProjectFilter, string | null> = {
  all: null,
  web: "/services/web.jpeg",
  graphic: "/services/design.jpeg",
  social: "/services/social.jpeg",
  invitations: "/services/invites.jpeg",
  cards: "/services/cards.jpeg",
};

function isValidFilter(value: string | undefined | null): value is ProjectFilter {
  return !!value && projectFilters.includes(value as ProjectFilter);
}

export function PortfolioGrid() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const { category } = useParams<{ category?: string }>();
  const [searchParams] = useSearchParams();
  const reduce = useReducedMotion();
  const [active, setActive] = useState<Project | null>(null);

  const filter: ProjectFilter = isValidFilter(category)
    ? category
    : isValidFilter(searchParams.get("category"))
    ? (searchParams.get("category") as ProjectFilter)
    : "all";

  const setFilter = (next: ProjectFilter) => {
    if (next === "all") {
      navigate("/portfolio");
    } else {
      navigate(`/portfolio/${next}`);
    }
  };

  const visible = useMemo(
    () =>
      filter === "all"
        ? publishedProjects
        : publishedProjects.filter((project) => project.category === filter),
    [filter]
  );

  return (
    <div className="space-y-5">
      {/* Filtres simples avec petite icône/image */}
      <div
        role="tablist"
        aria-label={t.portfolio.eyebrow}
        className="flex flex-wrap items-center gap-2"
      >
        {projectFilters.map((key) => {
          const isActive = filter === key;
          const icon = filterIcons[key];
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(key)}
              className={`relative inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                isActive
                  ? "border-transparent text-midnight"
                  : "border-lightblue/20 text-lightblue/75 hover:border-electric/45 hover:text-cool"
              }`}
            >
              {isActive && !reduce ? (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-electric"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              ) : null}
              {isActive && reduce ? (
                <span className="absolute inset-0 rounded-full bg-electric" />
              ) : null}

              <span className="relative flex items-center gap-2">
                {icon ? (
                  <img
                    src={icon}
                    alt=""
                    className="h-4 w-4 rounded-full object-cover"
                    loading="lazy"
                  />
                ) : null}
                {t.portfolio.filters[key]}
              </span>
            </button>
          );
        })}
      </div>

      {visible.length > 0 ? (
        <motion.div
          layout={!reduce}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.div
                key={project.slug}
                layout={!reduce}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard
                  project={project}
                  size="square"
                  priority={index < 2}
                  onOpen={setActive}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : null}

      {visible.length === 0 && filter !== "all" ? (
        <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
          <Info className="h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
          <p className="text-xs text-lightblue/70">{t.portfolio.emptyText}</p>
        </div>
      ) : null}

      <AnimatePresence>
        {active ? (
          <ProjectLightbox project={active} onClose={() => setActive(null)} />
        ) : null}
      </AnimatePresence>
    </div>
  );
}