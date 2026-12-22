import { PageHero } from "@/components/layout/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { CTASection } from "@/components/home/CTASection";
import { useI18n } from "@/i18n/LanguageProvider";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function PortfolioPage() {
  const { t } = useI18n();
  useDocumentTitle(`${t.portfolio.title} — Raqmi212`);

  return (
    <>
      <PageHero
        eyebrow={t.portfolio.eyebrow}
        title={t.portfolio.title}
        intro={t.portfolio.intro}
      />

     <Section bleed className="pb-20">
        <Container>
          <PortfolioGrid />
        </Container>
      </Section>

      <CTASection />
    </>
  );
}