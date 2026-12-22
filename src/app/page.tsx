import type { Metadata } from "next";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { CTASection } from "@/components/home/CTASection";
import { Hero } from "@/components/home/Hero";
import { MarqueeBand } from "@/components/home/MarqueeBand";
import { ProcessTeaser } from "@/components/home/ProcessTeaser";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WorkPreview } from "@/components/home/WorkPreview";

export const metadata: Metadata = {
  title: "Raqmi212 — Think. Create. Connect.",
  description:
    "We transform ideas into meaningful digital experiences through creativity, design and technology. Web development, branding, social media, invitations and business cards.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeBand />
      <AboutTeaser />
      <ServicesPreview />
      <WorkPreview />
      <ProcessTeaser />
      <CTASection />
    </>
  );
}
