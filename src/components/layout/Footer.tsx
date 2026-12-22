import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { navigation, site, whatsappLink } from "@/lib/site";
import { services } from "@/data/services";

const socialLinks = site.socials;

export function Footer() {
  const wa = whatsappLink(`Hello ${site.name}, I would like to talk about a project.`);
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-light/10 bg-[#050E1A]">
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(95,224,255,0.5),transparent)]" />
      <div className="pointer-events-none absolute -bottom-32 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(23,75,104,0.45),transparent_68%)] blur-3xl" />

      <div className="container-x relative pb-10 pt-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo markClassName="h-12 w-12" showTagline />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-light/70">
              {site.message}
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-light/60">
              A creative digital agency based in {site.location}, working with brands everywhere.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-light/15 px-4 py-2 font-montserrat text-[10px] font-semibold uppercase tracking-[0.16em] text-light/70 transition-colors hover:border-cyan/50 hover:text-[#5FE0FF]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="eyebrow">Navigation</h2>
            <ul className="mt-6 flex flex-col gap-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline text-sm text-light/70 transition-colors hover:text-cold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className="eyebrow">Services</h2>
            <ul className="mt-6 flex flex-col gap-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="link-underline text-sm text-light/70 transition-colors hover:text-cold"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow">Contact</h2>
            <div className="mt-6 flex flex-col gap-4">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-start gap-3 text-sm text-light/80 transition-colors hover:text-cold"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#5FE0FF]" />
                <span className="break-all">{site.email}</span>
              </a>
              <span className="inline-flex items-center gap-3 text-sm text-light/70">
                <MapPin className="h-4 w-4 shrink-0 text-[#5FE0FF]" />
                {site.location}
              </span>

              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 self-start rounded-full border border-[#5FE0FF]/35 px-4 py-2 text-[12px] font-medium text-[#5FE0FF] transition-colors hover:bg-[#5FE0FF]/10"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              ) : null}

              <Link
                href="/contact"
                className="group mt-2 inline-flex items-center gap-2 self-start font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-cold"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="hairline mt-16" />

        <div className="mt-8 flex flex-col items-start justify-between gap-5 text-[12px] text-light/50 sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="font-montserrat text-[10px] font-semibold uppercase tracking-[0.36em] text-light/40">
            {site.tagline}
          </p>
        </div>

        <p
          aria-hidden="true"
          className="mt-10 select-none text-center font-montserrat text-[clamp(3rem,13vw,10rem)] font-extrabold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgba(168,199,213,0.12)]"
        >
          RAQMI212
        </p>
      </div>
    </footer>
  );
}
