import { PageHero } from "@/components/layout/PageHero";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import { CTASection } from "@/components/home/CTASection";
import { useI18n } from "@/i18n/LanguageProvider";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function AboutPage() {
  const { t } = useI18n();
  useDocumentTitle("À propos — Raqmi212 | Agence créative digitale marocaine");

  return (
    <>
      <PageHero eyebrow={t.about.eyebrow} title={t.about.title} intro={t.about.p1} />

      <Section className="pt-0">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
            <Reveal>
              <p className="lead">{t.about.p2}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative">
                <SectionHeading
                  eyebrow={t.about.valuesTitle}
                  title={t.about.eyebrow}
                  titleClassName="display-md"
                />
                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {t.about.values.map((value, index) => (
                    <li
                      key={value.title}
                      className="glass rounded-3xl p-6 transition-colors hover:border-electric/35"
                    >
                      <span className="font-display text-xs font-semibold tracking-widest text-electric/70">
                        0{index + 1}
                      </span>
                      <h3 className="mt-4 display-sm">{value.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-lightblue/70">
                        {value.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <ProcessTimeline />
      <CTASection />
    </>
  );
}
