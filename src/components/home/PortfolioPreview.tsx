import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { publishedProjects } from "@/data/projects";
import { useI18n } from "@/i18n/LanguageProvider";

/** Home teaser: the most recent published projects only. */
export function PortfolioPreview() {
  const { t } = useI18n();
  const items = publishedProjects.slice(0, 3);
  const sizes = ["wide", "tall", "square"] as const;

  if (items.length === 0) return null;

  return (
    <Section>
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={t.portfolio.eyebrow}
            title={t.portfolio.title}
            intro={t.portfolio.intro}
          />
          <Reveal delay={0.1}>
            <Link
              to="/portfolio"
              className="link-underline inline-flex shrink-0 items-center gap-2 font-display text-sm font-semibold text-electric"
            >
              {t.common.viewAll}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              size={sizes[index % sizes.length]}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
