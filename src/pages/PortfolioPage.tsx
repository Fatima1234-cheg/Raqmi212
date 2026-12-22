import { PageHero } from "@/components/layout/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { CTASection } from "@/components/home/CTASection";
import { BadgeCheck } from "lucide-react";
import { useI18n } from "@/i18n/LanguageProvider";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function PortfolioPage() {
  const { t } = useI18n();
  useDocumentTitle("Portfolio — Raqmi212 | Projets conceptuels & directions créatives");

  return (
    <>
      <PageHero eyebrow={t.portfolio.eyebrow} title={t.portfolio.title} intro={t.portfolio.intro} />

      <Section className="pt-0">
        <Container>
          <PortfolioGrid />

          <Reveal>
            <div className="glass mt-14 flex items-start gap-4 rounded-3xl p-6">
              <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
              <div>
                <p className="font-display text-sm font-semibold text-cool">
                  {t.portfolio.unavailableTitle}
                </p>
                <p className="mt-1 max-w-2xl text-sm text-lightblue/70">
                  {t.portfolio.unavailableText}
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
