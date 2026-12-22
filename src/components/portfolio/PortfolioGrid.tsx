import { useCallback, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Info } from "lucide-react";
import {
  projectFilters,
  publishedProjects,
  type Project,
  type ProjectFilter,
} from "@/data/projects";
import { useI18n } from "@/i18n/LanguageProvider";

function isValidFilter(value: string | undefined | null): value is ProjectFilter {
  return !!value && projectFilters.includes(value as ProjectFilter);
}

function InlineProjectCarousel({ project }: { project: Project }) {
  const { t, pick, dir } = useI18n();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  // Construit la liste exacte : cover + gallery, sans doublons
  const images = useMemo(() => {
    const all = [
      { src: project.cover, alt: `${project.title} — ${pick(project.tagline)}` },
      ...project.gallery.map((item) => ({ src: item.src, alt: pick(item.alt) })),
    ];
    const seen = new Set<string>();
    return all.filter((img) => {
      if (seen.has(img.src)) return false;
      seen.add(img.src);
      return true;
    });
  }, [project, pick]);

  const total = images.length;
  const current = images[index];

  const go = useCallback(
    (delta: number) => setIndex((prev) => (prev + delta + total) % total),
    [total]
  );

  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;
  const PrevIcon = dir === "rtl" ? ChevronRight : ChevronLeft;

  return (
    <article className="overflow-hidden rounded-2xl border border-lightblue/12 bg-midnight/60">
      {/* En-tête */}
      <div className="flex items-center justify-between gap-3 px-4 pt-4">
        <div className="min-w-0">
          <span className="font-display text-[10px] font-semibold uppercase tracking-[0.14em] text-electric">
            {t.portfolio.filters[project.category]}
          </span>
          <h3 className="mt-1 truncate text-lg font-bold text-white">
            {project.title}
          </h3>
        </div>
        {total > 1 ? (
          <span className="font-display text-xs font-semibold tabular-nums text-lightblue/70">
            {index + 1} / {total}
          </span>
        ) : null}
      </div>

      {/* Image : object-contain pour voir l'image ENTIÈRE */}
      <div className="relative mt-3 h-[280px] w-full overflow-hidden bg-midnight/80 sm:h-[320px]">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.src}
            src={current.src}
            alt={current.alt}
            initial={reduce ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 h-full w-full object-contain p-2"
            loading="lazy"
          />
        </AnimatePresence>

        {total > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t.common.previous}
              className="absolute start-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-lightblue/20 bg-midnight/80 text-cool backdrop-blur transition-colors hover:border-electric/60 hover:text-electric"
            >
              <PrevIcon className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.common.next}
              className="absolute end-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-lightblue/20 bg-midnight/80 text-cool backdrop-blur transition-colors hover:border-electric/60 hover:text-electric"
            >
              <NextIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      {/* Points de pagination — BLEU ÉLECTRIQUE */}
      {total > 1 ? (
        <div className="flex items-center justify-center gap-2 py-4">
          {images.map((image, i) => {
            const active = i === index;
            return (
              <button
                key={image.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={image.alt}
                aria-current={active}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  active
                    ? "w-7 bg-electric shadow-[0_0_12px_rgba(56,225,255,0.85)]"
                    : "w-2.5 bg-lightblue/30 hover:bg-lightblue/60"
                }`}
              />
            );
          })}
        </div>
      ) : (
        <div className="h-4" />
      )}
    </article>
  );
}

export function PortfolioGrid() {
  const { t } = useI18n();
  const navigate = useNavigate();
  const { category } = useParams<{ category?: string }>();
  const [searchParams] = useSearchParams();
  const reduce = useReducedMotion();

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
    <div className="space-y-6">
      {/* Filtres */}
      <div className="flex flex-wrap items-center gap-2" role="tablist">
        {projectFilters.map((key) => {
          const isActive = filter === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(key)}
              className={`relative rounded-full border px-4 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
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
              <span className="relative">{t.portfolio.filters[key]}</span>
            </button>
          );
        })}
      </div>

      {/* Galeries automatiques */}
      {visible.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {visible.map((project) => (
            <InlineProjectCarousel key={project.slug} project={project} />
          ))}
        </div>
      ) : null}

      {visible.length === 0 && filter !== "all" ? (
        <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
          <Info className="h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
          <p className="text-xs text-lightblue/70">{t.portfolio.emptyText}</p>
        </div>
      ) : null}
    </div>
  );
}