import { ArrowUpRight } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Link } from "react-router-dom";
import { useI18n } from "@/i18n/LanguageProvider";

export function AboutTeaser() {
  const { t } = useI18n();

  return (
    <Section>
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />
            <Reveal delay={0.1}>
              <p className="lead mt-6 max-w-xl">{t.about.p1}</p>
            </Reveal>
            <Reveal delay={0.16}>
              <Link
                to="/about"
                className="link-underline mt-8 inline-flex items-center gap-2 font-display text-sm font-semibold text-electric"
              >
                {t.common.learnMore}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {t.about.values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.08}>
                <article className="glass group h-full rounded-3xl p-6 transition-colors hover:border-electric/35">
                  <span className="font-display text-xs font-semibold tracking-widest text-electric/70">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 display-sm">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-lightblue/70">
                    {value.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
