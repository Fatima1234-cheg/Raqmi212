import { PageHero } from "@/components/layout/PageHero";
import { Container, Section } from "@/components/ui/Section";
import { ServiceBlock } from "@/components/services/ServiceBlock";
import { CTASection } from "@/components/home/CTASection";
import { services } from "@/data/services";
import { useI18n } from "@/i18n/LanguageProvider";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function ServicesPage() {
  const { t } = useI18n();
  useDocumentTitle("Services — Raqmi212 | Web, design, social media, invitations, cartes");

  return (
    <>
      <PageHero eyebrow={t.services.eyebrow} title={t.services.title} intro={t.services.intro} />

      <Section className="pt-0">
        <Container>
          {services.map((service, index) => (
            <ServiceBlock key={service.slug} service={service} index={index} />
          ))}
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
