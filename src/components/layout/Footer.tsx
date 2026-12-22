import { Link } from "react-router-dom";
import { ArrowUp, Instagram, Mail } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { FaFacebook, FaTiktok } from "react-icons/fa6";
import { MoroccanPattern } from "@/components/ui/MoroccanPattern";
import { NAV_ITEMS, mailtoLink, site } from "@/data/site";
import { services } from "@/data/services";
import { useI18n } from "@/i18n/LanguageProvider";

export function Footer() {
  const { t, pick } = useI18n();

  return (
    <footer className="relative mt-10 border-t border-lightblue/12 bg-[#050F1E]">
      <MoroccanPattern className="pointer-events-none absolute inset-0 opacity-[0.05]" />

      <div className="shell relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Logo markClassName="h-11 w-11" showTagline />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-lightblue/70">
              {t.footer.about}
            </p>
          </div>

          <nav aria-label={t.footer.navTitle}>
            <h3 className="eyebrow">{t.footer.navTitle}</h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link
                    to={item.to}
                    className="link-underline text-sm text-lightblue/75 transition-colors hover:text-cool"
                  >
                    {t.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.footer.servicesTitle}>
            <h3 className="eyebrow">{t.footer.servicesTitle}</h3>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services#${service.slug}`}
                    className="link-underline text-sm text-lightblue/75 transition-colors hover:text-cool"
                  >
                    {pick(service.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow">{t.footer.contactTitle}</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={mailtoLink()}
                  className="inline-flex items-center gap-2 text-sm text-lightblue/75 transition-colors hover:text-cool"
                >
                  <Mail className="h-4 w-4 text-electric" aria-hidden="true" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-lightblue/75 transition-colors hover:text-cool"
                >
                  <Instagram className="h-4 w-4 text-electric" aria-hidden="true" />
                  {site.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={site.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-lightblue/75 transition-colors hover:text-cool"
                >
                  <FaFacebook className="h-4 w-4 text-electric" aria-hidden="true" />
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href={site.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-lightblue/75 transition-colors hover:text-cool"
                >
                  <FaTiktok className="h-4 w-4 text-electric" aria-hidden="true" />
                  TikTok
                </a>
              </li>
            </ul>

            <Link to="/contact" className="btn-ghost mt-6 !py-2.5 !px-5 !text-[13px]">
              {t.nav.cta}
            </Link>
          </div>
        </div>

        <div className="hairline my-10" />

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-lightblue/55">
            {t.footer.madeIn}
          </p>
          <p className="text-xs text-lightblue/45">
            {pick(site.location)} · © {new Date().getFullYear()} {site.name}. {t.footer.rights}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 text-xs text-lightblue/60 transition-colors hover:text-electric"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            {t.footer.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
}
