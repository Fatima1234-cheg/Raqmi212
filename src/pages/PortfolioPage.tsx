import { Container, Section } from "@/components/ui/Section";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { useI18n } from "@/i18n/LanguageProvider";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function PortfolioPage() {
  const { t } = useI18n();
  useDocumentTitle(`${t.portfolio.title} — Raqmi212`);

  return (
    <Section className="!py-10 pt-[calc(var(--nav-h)+4rem)]">
      <Container>
        <div className="space-y-8">
          {/* Définition */}
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span className="h-px w-8 bg-electric/60" />
              <span className="eyebrow">{t.portfolio.eyebrow}</span>
            </div>
            <h1 className="mt-3 display-md">{t.portfolio.title}</h1>
            <p className="mt-3 text-sm leading-relaxed text-lightblue/70">
              {t.portfolio.intro}
            </p>
          </div>

          {/* Filtres + grille */}
          <PortfolioGrid />
        </div>
      </Container>
    </Section>
  );
}