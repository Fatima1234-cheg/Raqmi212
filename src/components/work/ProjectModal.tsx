"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Info, X } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { EASE } from "@/lib/motion";
import type { Project } from "@/data/projects";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal"
          className="fixed inset-0 z-[160] flex items-start justify-center overflow-y-auto p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
        >
          <button
            type="button"
            aria-label="Close case study"
            onClick={onClose}
            className="fixed inset-0 cursor-default bg-night/85 backdrop-blur-xl"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} — case study`}
            initial={{ opacity: 0, y: reduce ? 0 : 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : 20 }}
            transition={{ duration: reduce ? 0 : 0.45, ease: EASE }}
            className="relative my-0 w-full max-w-5xl border border-light/12 bg-[#071426] sm:my-8"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-[16/8]">
              <SmartImage
                src={project.image}
                alt={`${project.title} — cover`}
                sizes="(max-width: 1024px) 100vw, 1024px"
                priority
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,20,38,0.35),rgba(7,20,38,0.9))]"
              />

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-light/25 bg-night/70 text-cold backdrop-blur-md transition-colors hover:border-cyan/60 hover:text-[#5FE0FF]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-9">
                <span className="inline-flex items-center gap-2 border border-light/20 bg-night/60 px-3 py-1.5 font-montserrat text-[9.5px] font-semibold uppercase tracking-[0.22em] text-light/80 backdrop-blur-md">
                  {project.categoryLabel}
                </span>
                <h2 className="display display-md mt-5 text-cold">{project.title}</h2>
                <p className="mt-2 text-[14px] text-light/70">{project.tagline}</p>
              </div>
            </div>

            <div className="p-6 sm:p-9">
              <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <h3 className="eyebrow">Overview</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-light/80">
                    {project.description}
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-light/70">
                    {project.caseStudy.context}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-light/12 px-3 py-1 text-[11px] text-light/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <h3 className="eyebrow">Creative direction</h3>
                    <p className="mt-4 text-[14.5px] leading-relaxed text-light/75">
                      {project.caseStudy.direction}
                    </p>
                  </div>

                  <div>
                    <h3 className="eyebrow">Scope</h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.caseStudy.scope.map((item) => (
                        <li
                          key={item}
                          className="border border-light/12 px-3 py-1.5 text-[12px] text-light/75"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {project.gallery.length > 0 ? (
                <div className="mt-12 grid gap-5 sm:grid-cols-2">
                  {project.gallery.map((item) => (
                    <div
                      key={item.src}
                      className="relative aspect-[4/3] w-full overflow-hidden border border-light/12"
                    >
                      <SmartImage src={item.src} alt={item.alt} sizes="(max-width: 640px) 100vw, 50vw" />
                    </div>
                  ))}
                </div>
              ) : null}

              {project.isPlaceholder ? (
                <div className="mt-10 flex items-start gap-3 border border-light/12 bg-deep/25 p-4">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#5FE0FF]" />
                  <p className="text-[13px] leading-relaxed text-light/65">
                    This entry is a demo placeholder with replaceable visuals and copy. Real project
                    images and details are dropped into the same layout.
                  </p>
                </div>
              ) : null}

              <div className="mt-10 flex flex-col gap-4 border-t border-light/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-light/50">
                  Want something similar?
                </p>
                <Link
                  href={`/contact?service=${encodeURIComponent(project.categoryLabel)}`}
                  className="btn-primary"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
