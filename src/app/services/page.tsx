import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/home/CTASection";
import { MarqueeBand } from "@/components/home/MarqueeBand";
import { PageHero } from "@/components/pages/PageHero";
import { ServiceShowcase } from "@/components/services/ServiceShowcase";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, graphic design & branding, social media management, invitations design and business cards — the five services of Raqmi212.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Creative services built
            <br />
            for <span className="text-gradient">real brands.</span>
          </>
        }
        description="Five complementary disciplines that cover the full journey of a brand online — from the logo on a card to the website it lives on."
        meta={
          <ul className="flex flex-wrap gap-2">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={`#${service.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-light/12 px-4 py-2 text-[11.5px] text-light/65 transition-colors hover:border-cyan/50 hover:text-cold"
                >
                  <span className="text-[#5FE0FF]">{service.number}</span>
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        }
      />

      <section className="container-x pb-10">
        <ServiceShowcase services={services} />
      </section>

      <MarqueeBand />
      <CTASection />
    </>
  );
}
