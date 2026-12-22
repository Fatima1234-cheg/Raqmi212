import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceVisual } from "./ServiceVisual";
import { serviceCategory, type Service } from "@/data/services";
import { getPublishedByCategory } from "@/data/projects";
import { useI18n } from "@/i18n/LanguageProvider";

export function ServiceBlock({ service, index }: { service: Service; index: number }) {
  const { t, pick, pickList } = useI18n();
  const Icon = service.icon;
  const reversed = index % 2 === 1;
  const offerings = pickList(service.offerings);
  const category = serviceCategory[service.slug];
  const projectCount = getPublishedByCategory(category).length;

  return (
    <section
      id={service.slug}
      className="scroll-mt-28 border-t border-lightblue/12 py-16 lg:py-20"
    >
      <div
        className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
          reversed ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <Reveal>
          <div className="relative">
            <span
              className="pointer-events-none absolute -left-2 -top-10 font-display text-[7rem] font-extrabold leading-none opacity-15 lg:text-[9rem]"
              style={{ color: service.accent }}
              aria-hidden="true"
            >
              {service.number}
            </span>
            <ServiceVisual slug={service.slug} accent={service.accent} />
          </div>
        </Reveal>

        <div className={reversed ? "lg:pe-4" : "lg:ps-4"}>
          <Reveal delay={0.08}>
            <div className="flex items-center gap-3">
              <span
                className="grid h-10 w-10 place-items-center rounded-full border"
                style={{ borderColor: `${service.accent}66`, color: service.accent }}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="eyebrow">{`${service.number} — ${t.services.eyebrow}`}</span>
            </div>

            <h3 className="mt-5 display-md">{pick(service.title)}</h3>
            <p className="lead mt-4 max-w-xl">{pick(service.description)}</p>

            <p className="mt-8 font-display text-xs font-semibold uppercase tracking-[0.2em] text-lightblue/50">
              {t.services.deliverables}
            </p>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {offerings.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-lightblue/80">
                  <Check
                    className="h-4 w-4 shrink-0"
                    style={{ color: service.accent }}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link to="/contact" className="btn-ghost !py-3 !px-6">
                {t.services.cta}
                <ArrowUpRight className="h-4 w-4 text-electric" aria-hidden="true" />
              </Link>

              {projectCount > 0 ? (
                <Link
                  to={`/portfolio?category=${category}`}
                  className="link-underline inline-flex items-center gap-2 font-display text-sm font-semibold text-electric"
                >
                  {t.services.viewProjects}
                  <span className="text-lightblue/60">({projectCount})</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
