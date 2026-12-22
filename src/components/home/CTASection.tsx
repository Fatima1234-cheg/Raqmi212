import { ArrowUpRight, Mail } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { MoroccanPattern } from "@/components/ui/MoroccanPattern";
import { Reveal } from "@/components/ui/Reveal";
import { mailtoLink, site } from "@/data/site";
import { useI18n } from "@/i18n/LanguageProvider";

export function CTASection() {
  const { t } = useI18n();

  return (
    <section className="relative py-24 lg:py-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-lightblue/15 bg-gradient-to-br from-petrol/40 via-deep/50 to-midnight p-10 sm:p-14 lg:p-20">
            <MoroccanPattern className="pointer-events-none absolute inset-0 opacity-[0.07]" />
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-electric/15 blur-[110px]" />

            <div className="relative max-w-2xl">
              <p className="eyebrow">{t.contact.eyebrow}</p>
              <h2 className="mt-5 display-lg">{t.contact.title}</h2>
              <p dir="rtl" lang="ar" className="mt-4 font-arabic text-lg text-lightblue/85">
                {t.contact.arabic}
              </p>
              <p className="lead mt-5">{t.contact.intro}</p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button to="/contact" variant="primary">
                  {t.common.startProject}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href={mailtoLink()} variant="ghost">
                  <Mail className="h-4 w-4 text-electric" aria-hidden="true" />
                  {site.email}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
