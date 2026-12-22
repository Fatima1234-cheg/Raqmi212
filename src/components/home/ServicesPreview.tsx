import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";
import { useI18n } from "@/i18n/LanguageProvider";

/** Editorial service list — asymmetric rows rather than repeated cards. */
export function ServicesPreview() {
  const { t, pick } = useI18n();

  return (
    <Section className="bg-[#060f1c]">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} />
          <Reveal delay={0.1}>
            <Link
              to="/services"
              className="link-underline inline-flex shrink-0 items-center gap-2 font-display text-sm font-semibold text-electric"
            >
              {t.common.viewAll}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <ul className="mt-14 divide-y divide-lightblue/12 border-y border-lightblue/12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <li key={service.slug}>
                <Reveal delay={index * 0.05}>
                  <Link
                    to={`/services#${service.slug}`}
                    className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 py-7 transition-colors sm:gap-8"
                  >
                    <span className="font-display text-sm font-semibold text-lightblue/40 transition-colors group-hover:text-electric">
                      {service.number}
                    </span>

                    <span className="min-w-0">
                      <span className="flex items-center gap-3">
                        <Icon
                          className="h-5 w-5 shrink-0 transition-colors"
                          style={{ color: service.accent }}
                          aria-hidden="true"
                        />
                        <span className="display-sm truncate group-hover:text-white">
                          {pick(service.title)}
                        </span>
                      </span>
                      <span className="mt-1 block truncate text-sm text-lightblue/60">
                        {pick(service.short)}
                      </span>
                    </span>

                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-lightblue/20 text-cool transition-all duration-300 group-hover:-translate-y-1"
                      style={{ borderColor: `${service.accent}55` }}
                    >
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
