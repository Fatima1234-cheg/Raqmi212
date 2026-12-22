import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Container, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SmartImage } from "@/components/ui/SmartImage";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { Button } from "@/components/ui/Button";
import { getProject, publishedProjects } from "@/data/projects";
import { useI18n } from "@/i18n/LanguageProvider";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { NotFoundPage } from "./NotFoundPage";

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, pick, pickList } = useI18n();
  const project = slug ? getProject(slug) : undefined;

  useDocumentTitle(
    project
      ? `${project.title} — Raqmi212 | ${pick(project.tagline)}`
      : "Projet — Raqmi212"
  );

  if (!project || !project.available) {
    return <NotFoundPage />;
  }

  const related = publishedProjects
    .filter((item) => item.slug !== project.slug)
    .slice(0, 2);

  return (
    <>
      <Section className="pb-0 pt-[calc(var(--nav-h)+3rem)]">
        <Container>
          <Reveal>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-lightblue/70 transition-colors hover:text-electric"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              {t.common.backToPortfolio}
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-electric/40 bg-electric/8 px-3 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-electric">
                {t.common.concept}
              </span>
              <span className="eyebrow">{t.portfolio.filters[project.category]}</span>
            </div>

            <h1 className="mt-5 display-lg max-w-4xl">{project.title}</h1>
            <p className="lead mt-5 max-w-3xl">{pick(project.tagline)}</p>
          </Reveal>
        </Container>
      </Section>

      <Section className="pb-0">
        <Container>
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-lightblue/12">
              <SmartImage
                src={project.cover}
                alt={`${project.title} — ${pick(project.tagline)}`}
                ratio="aspect-[16/9]"
                priority
              />
            </div>
          </Reveal>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div className="space-y-10">
              <Reveal>
                <div>
                  <p className="eyebrow">{t.common.overview}</p>
                  <p className="lead mt-4">{pick(project.description)}</p>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <div className="glass rounded-3xl p-7">
                  <p className="eyebrow">{t.common.direction}</p>
                  <p className="mt-4 text-sm leading-relaxed text-lightblue/80">
                    {pick(project.direction)}
                  </p>
                </div>
              </Reveal>

              {project.gallery.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.gallery.map((item, index) => (
                    <Reveal key={item.src} delay={index * 0.06}>
                      <SmartImage
                        src={item.src}
                        alt={pick(item.alt)}
                        ratio="aspect-[4/3]"
                        className="rounded-3xl border border-lightblue/12"
                      />
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </div>

            <aside className="space-y-8">
              <Reveal delay={0.1}>
                <div className="glass rounded-3xl p-7">
                  <p className="eyebrow">{t.common.deliverables}</p>
                  <ul className="mt-5 space-y-3">
                    {pickList(project.deliverables).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-lightblue/80">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="flex flex-wrap gap-2">
                  {pickList(project.tags).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-lightblue/20 px-3 py-1 text-xs text-lightblue/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.22}>
                <div className="glass rounded-3xl p-7">
                  <p className="text-sm text-lightblue/80">{t.contact.intro}</p>
                  <Button to="/contact" variant="primary" className="mt-5 w-full">
                    {t.common.startProject}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </Reveal>
            </aside>
          </div>
        </Container>
      </Section>

      {related.length > 0 ? (
        <Section className="pt-0">
          <Container>
            <h2 className="display-md">{t.common.related}</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {related.map((item) => (
                <ProjectCard key={item.slug} project={item} size="wide" />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
