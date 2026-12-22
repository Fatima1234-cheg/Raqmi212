import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { services, serviceCategory } from "@/data/services";
import { getPublishedByCategory, type ProjectCategory } from "@/data/projects";
import { useI18n } from "@/i18n/LanguageProvider";

/** Photo used inside each service circle. */
const categoryImage: Record<ProjectCategory, string> = {
  web: "/services/web.jpeg",
  graphic: "/services/design.jpeg",
  social: "/services/social.jpeg",
  invitations: "/services/invites.jpeg",
  cards: "/services/cards.jpeg",
};

/**
 * "Browse by service" — five service circles. Each one links to the portfolio
 * filtered by its category, so a service reveals every project associated
 * with it. Counts only ever include published (real-visual) projects.
 */
export function CategoryLinks() {
  const { t, pick } = useI18n();
  const reduce = useReducedMotion();

  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow={t.browse.eyebrow}
          title={t.browse.title}
          intro={t.browse.intro}
          align="center"
        />

        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
          {services.map((service, index) => {
            const category = serviceCategory[service.slug];
            const count = getPublishedByCategory(category).length;
            const label = count <= 1 ? t.browse.projectOne : t.browse.projectMany;

            return (
              <motion.div
                key={service.slug}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
              >
                <Link
                  to={`/portfolio?category=${category}`}
                  className="group flex flex-col items-center gap-4 text-center"
                  aria-label={`${pick(service.title)} — ${count} ${label}`}
                >
                  <span className="relative">
                    {/* accent ring */}
                    <span
                      className="absolute inset-0 rounded-full opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background: `conic-gradient(from 140deg, ${service.accent}, transparent 45%, ${service.accent}40)`,
                      }}
                      aria-hidden="true"
                    />
                    {/* hover glow */}
                    <span
                      className="absolute inset-1 rounded-full opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-50"
                      style={{ background: service.accent }}
                      aria-hidden="true"
                    />
                    {/* photo */}
                    <span className="relative m-[2px] block h-28 w-28 overflow-hidden rounded-full bg-midnight sm:h-32 sm:w-32">
                      <img
                        src={categoryImage[category]}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <span className="absolute inset-0 bg-midnight/40 transition-colors duration-500 group-hover:bg-midnight/15" />
                    </span>
                    {/* arrow chip */}
                    <span
                      className="absolute -bottom-1 -right-1 grid h-10 w-10 place-items-center rounded-full border bg-midnight shadow-lg transition-transform duration-300 group-hover:-translate-y-1"
                      style={{ borderColor: `${service.accent}66` }}
                      aria-hidden="true"
                    >
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
                        style={{ color: service.accent }}
                      />
                    </span>
                  </span>

                  <span>
                    <span className="block font-display text-base font-semibold text-cool transition-colors group-hover:text-electric">
                      {pick(service.title)}
                    </span>
                    <span className="mt-1 block text-xs uppercase tracking-[0.16em] text-lightblue/55">
                      {count} {label}
                    </span>
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
