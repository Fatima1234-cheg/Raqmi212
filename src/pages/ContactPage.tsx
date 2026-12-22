import { Instagram, Mail } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { mailtoLink, site } from "@/data/site";
import { useI18n } from "@/i18n/LanguageProvider";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function ContactPage() {
  const { t, pick } = useI18n();
  useDocumentTitle("Contact — Raqmi212 | Parlons de votre projet");

  return (
    <>
      <PageHero
        eyebrow={t.contact.eyebrow}
        title={
          <>
            {t.contact.title}
            <span dir="rtl" lang="ar" className="mt-4 block font-arabic text-2xl text-lightblue/85 sm:text-3xl">
              {t.contact.arabic}
            </span>
          </>
        }
        intro={t.contact.intro}
      />

      <Section className="pt-0">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
            <Reveal>
              <ContactForm />
            </Reveal>

            <div className="space-y-6">
              <Reveal delay={0.08}>
                <div className="glass rounded-3xl p-7">
                  <p className="eyebrow">{t.contact.directTitle}</p>
                  <ul className="mt-5 space-y-4">
                    <li>
                      <a
                        href={mailtoLink()}
                        className="group flex items-center gap-3 text-sm text-lightblue/80 transition-colors hover:text-cool"
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-full border border-lightblue/20 text-electric transition-colors group-hover:border-electric/50">
                          <Mail className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-lightblue/50">
                            {t.contact.emailLabel}
                          </span>
                          {site.email}
                        </span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={site.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 text-sm text-lightblue/80 transition-colors hover:text-cool"
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-full border border-lightblue/20 text-electric transition-colors group-hover:border-electric/50">
                          <Instagram className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          <span className="block font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-lightblue/50">
                            {t.contact.instagram}
                          </span>
                          {site.instagramHandle}
                        </span>
                      </a>
                    </li>
                  </ul>
                  <p className="mt-6 text-xs text-lightblue/50">{pick(site.location)}</p>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="glass rounded-3xl p-7">
                  <p className="eyebrow">{t.contact.stepsTitle}</p>
                  <ol className="mt-5 space-y-4">
                    {t.contact.steps.map((step, index) => (
                      <li key={step} className="flex items-start gap-3 text-sm text-lightblue/80">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-electric/40 font-display text-[10px] font-semibold text-electric">
                          {index + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
