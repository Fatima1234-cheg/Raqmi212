"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectCard } from "@/components/work/ProjectCard";
import { ProjectModal } from "@/components/work/ProjectModal";
import { EASE } from "@/lib/motion";
import { projects, workCategories, type Project, type WorkCategory } from "@/data/projects";

/** Asymmetric span rhythm for the portfolio grid (12 columns). */
const spanPattern = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
  "lg:col-span-7",
  "lg:col-span-5",
];

const ratioPattern = [
  "aspect-[16/11]",
  "aspect-[4/3]",
  "aspect-[4/3]",
  "aspect-[16/11]",
  "aspect-[16/11]",
  "aspect-[16/11]",
  "aspect-[16/11]",
  "aspect-[4/3]",
];

type Filter = (typeof workCategories)[number]["slug"];

export function PortfolioGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === (filter as WorkCategory))),
    [filter]
  );

  // Deep links such as /work#aya-coffeeshop-identity open the case study directly.
  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (!id) return;
    const match = projects.find((project) => project.id === id);
    if (match) setActive(match);
  }, []);

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        {workCategories.map((category) => {
          const isActive = filter === category.slug;
          const count =
            category.slug === "all"
              ? projects.length
              : projects.filter((p) => p.category === category.slug).length;

          return (
            <button
              key={category.slug}
              type="button"
              onClick={() => setFilter(category.slug)}
              aria-pressed={isActive}
              className={`relative rounded-full border px-4 py-2.5 font-montserrat text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 sm:px-5 ${
                isActive
                  ? "border-transparent text-night"
                  : "border-light/15 text-light/65 hover:border-cyan/45 hover:text-cold"
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-[linear-gradient(120deg,#7EE9FF,#38C6F2)]"
                  transition={{ duration: 0.45, ease: EASE }}
                />
              ) : null}
              <span className="relative flex items-center gap-2">
                {category.label}
                <span className={isActive ? "text-night/60" : "text-light/35"}>{count}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid gap-10 sm:gap-12 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-16">
        <AnimatePresence mode="popLayout" initial={false}>
          {filtered.map((project, index) => (
            <motion.div
              key={project.id}
              layout="position"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EASE }}
              className={spanPattern[index % spanPattern.length]}
            >
              <ProjectCard
                project={project}
                index={index}
                ratio={ratioPattern[index % ratioPattern.length]}
                onOpen={setActive}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-center text-sm text-light/60">
          No project in this category yet — new work is added regularly.
        </p>
      ) : null}

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </>
  );
}
