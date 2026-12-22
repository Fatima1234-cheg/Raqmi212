import { useCallback, useEffect, useMemo, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { useI18n } from "@/i18n/LanguageProvider";

type ProjectLightboxProps = {
  project: Project;
  onClose: () => void;
};

/**
 * Full-screen gallery for a project: the cover plus every image in
 * `project.gallery`, with no detail page. Navigable with the arrow keys,
 * the on-screen controls and the thumbnails; closable with Escape or a click
 * on the backdrop.
 */
export function ProjectLightbox({ project, onClose }: ProjectLightboxProps) {
  const { t, pick, dir } = useI18n();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  const images = useMemo(
    () => [
      { src: project.cover, alt: `${project.title} — ${pick(project.tagline)}` },
      ...project.gallery.map((item) => ({ src: item.src, alt: pick(item.alt) })),
    ],
    [project, pick]
  );

  const total = images.length;
  const current = images[index];

  const go = useCallback(
    (delta: number) => setIndex((prev) => (prev + delta + total) % total),
    [total]
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const stop = (event: MouseEvent<HTMLElement>) => event.stopPropagation();

  // In RTL the "next" control should point left.
  const NextIcon = dir === "rtl" ? ChevronLeft : ChevronRight;
  const PrevIcon = dir === "rtl" ? ChevronRight : ChevronLeft;

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — ${t.common.gallery}`}
      className="fixed inset-0 z-[100] flex flex-col bg-midnight/95 backdrop-blur-md"
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? undefined : { opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClose}
    >
      {/* Barre supérieure */}
      <div
        className="flex items-center justify-between gap-4 px-4 pt-4 sm:px-6"
        onClick={stop}
      >
        <div className="min-w-0">
          <span className="eyebrow">{t.portfolio.filters[project.category]}</span>
          <h2 className="truncate display-sm">{project.title}</h2>
        </div>
        <div className="flex items-center gap-3">
          {total > 1 ? (
            <span className="font-display text-xs font-semibold tabular-nums text-lightblue/70">
              {index + 1} / {total}
            </span>
          ) : null}
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label={t.nav.close}
            className="grid h-11 w-11 place-items-center rounded-full border border-lightblue/20 text-cool transition-colors hover:border-electric/50 hover:text-electric"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Image principale */}
      <div className="relative min-h-0 flex-1" onClick={stop}>
        <AnimatePresence mode="wait">
          <motion.img
            key={current.src}
            src={current.src}
            alt={current.alt}
            initial={reduce ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 m-auto max-h-full max-w-full rounded-2xl border border-lightblue/12 object-contain shadow-2xl"
          />
        </AnimatePresence>

        {total > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t.common.previous}
              className="absolute start-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-lightblue/20 bg-midnight/70 text-cool backdrop-blur transition-colors hover:border-electric/50 hover:text-electric sm:start-6"
            >
              <PrevIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.common.next}
              className="absolute end-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-lightblue/20 bg-midnight/70 text-cool backdrop-blur transition-colors hover:border-electric/50 hover:text-electric sm:end-6"
            >
              <NextIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>

      {/* Vignettes */}
      {total > 1 ? (
        <div
          className="flex justify-center gap-2 overflow-x-auto p-4 sm:p-6"
          onClick={stop}
        >
          {images.map((image, i) => {
            const active = i === index;
            return (
              <button
                key={image.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={image.alt}
                aria-current={active}
                className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl border transition-all duration-300 ${
                  active
                    ? "border-electric opacity-100"
                    : "border-lightblue/12 opacity-55 hover:opacity-90"
                }`}
              >
                <img
                  src={image.src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      ) : null}
    </motion.div>,
    document.body
  );
}
