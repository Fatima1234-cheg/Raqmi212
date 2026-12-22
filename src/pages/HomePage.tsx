import { Hero } from "@/components/home/Hero";
import { MarqueeBand } from "@/components/home/MarqueeBand";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { PortfolioPreview } from "@/components/home/PortfolioPreview";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import { CTASection } from "@/components/home/CTASection";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function HomePage() {
  useDocumentTitle("Raqmi212 — Agence créative digitale au Maroc | Think. Create. Connect.");

  return (
    <>
      <Hero />
      <MarqueeBand />
      <AboutTeaser />
      <ServicesPreview />
      <PortfolioPreview />
      <ProcessTimeline />
      <CTASection />
    </>
  );
}
