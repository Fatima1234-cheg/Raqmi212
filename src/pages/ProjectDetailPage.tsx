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
      {/* ───────────────── HEADER : TEXTE À GAUCHE / COVER À DROITE ───────────────── */}
      <Section className="py-0 pb-20 pt-[calc(var(--nav-h)+2rem)]">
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

          {/* Grille centrée : espace réduit */}
          <div className="mx-auto mt-6 grid max-w-5xl items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-8">
            {/* Texte à gauche */}
            <Reveal delay={0.05}>
              <div className="max-w-md">
                <h1 className="display-lg">{project.title}</h1>

                <p className="mt-2 text-base leading-relaxed text-lightblue/85">
                  {pick(project.tagline)}
                </p>

                <p className="mt-2 text-sm leading-relaxed text-lightblue/70">
                  {pick(project.description)}
                </p>
              </div>
            </Reveal>

            {/* Image cover à droite */}
            <Reveal delay={0.12}>
              <div className="mx-auto w-full max-w-[650px] overflow-hidden rounded-[1.75rem] border-t-2 border-lightblue/12 bg-navy/40 shadow-[0_18px_50px_-28px_rgba(56,225,255,0.35)]">
                <SmartImage
                  src={project.cover}
                  alt={`${project.title} — ${pick(project.tagline)}`}
                  ratio="auto"
                  priority
                  className="h-[450px] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ───────────────── DÉTAILS + GALERIE + ASIDE ───────────────── */}
   <Section bleed className="pb-20">
        <Container>
          <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:gap-8">
            <div className="space-y-6">
              <Reveal>
                <div>
                  <p className="eyebrow">{t.common.overview}</p>
                  <p className="lead mt-3">{pick(project.description)}</p>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <div className="glass rounded-3xl p-6">
                  <p className="eyebrow">{t.common.direction}</p>
                  <p className="mt-3 text-sm leading-relaxed text-lightblue/80">
                    {pick(project.direction)}
                  </p>
                </div>
              </Reveal>

              {/* Galerie : grille 2 colonnes */}
              {project.gallery.length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.gallery.map((item, index) => (
                    <Reveal key={item.src} delay={index * 0.06}>
                      <SmartImage
                        src={item.src}
                        alt={pick(item.alt)}
                        ratio=""
                        className="rounded-3xl border border-lightblue/12"
                      />
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </div>

            <aside className="space-y-5">
              <Reveal delay={0.1}>
                <div className="glass rounded-3xl p-6">
                  <p className="eyebrow">{t.common.deliverables}</p>
                  <ul className="mt-4 space-y-2">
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
                <div className="glass rounded-3xl p-6">
                  <p className="text-sm text-lightblue/80">{t.contact.intro}</p>
                  <Button to="/contact" variant="primary" className="mt-4 w-full">
                    {t.common.startProject}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </Reveal>
            </aside>
          </div>
        </Container>
      </Section>

      {/* ───────────────── PROJETS LIÉS ───────────────── */}
      {related.length > 0 ? (
       <Section bleed className="pb-20">
          <Container>
            <h2 className="display-md">{t.common.related}</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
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