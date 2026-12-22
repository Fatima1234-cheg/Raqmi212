import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHero } from "@/components/pages/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Have a project in mind? Tell Raqmi212 about it — web development, branding, social media, invitations or business cards.",
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  {
    title: "We read your brief",
    text: "Every enquiry is reviewed by a person, never an autoresponder.",
  },
  {
    title: "We answer with a direction",
    text: "You get a first creative angle and an honest opinion on scope.",
  },
  {
    title: "We plan the next step",
    text: "If it fits, we agree on deliverables, timeline and budget.",
  },
];

export default function ContactPage() {
  const wa = whatsappLink(`Hello ${site.name}, I would like to discuss a project.`);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Have a Project
            <br />
            in <span className="text-gradient">Mind?</span>
          </>
        }
        description="Tell us what you are building and where you want to take it. We answer every enquiry with a clear next step."
        meta={
          <a
            href={`mailto:${site.email}`}
            className="group inline-flex items-center gap-3 font-montserrat text-[13px] font-semibold tracking-[0.06em] text-cold"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-light/25 transition-colors group-hover:border-cyan/60 group-hover:bg-cyan/10">
              <Mail className="h-4 w-4 text-[#5FE0FF]" />
            </span>
            {site.email}
          </a>
        }
      />

      <section className="container-x pb-24 sm:pb-32">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <Reveal>
            <Suspense
              fallback={
                <div className="h-[560px] animate-pulse border border-light/12 bg-deep/20" />
              }
            >
              <ContactForm />
            </Suspense>
          </Reveal>

          <div className="flex flex-col gap-10">
            <Reveal delay={0.08}>
              <div className="border border-light/12 bg-deep/20 p-7">
                <h2 className="eyebrow">Direct contact</h2>
                <div className="mt-6 flex flex-col gap-4">
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-start gap-3 text-[14px] text-light/80 transition-colors hover:text-cold"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#5FE0FF]" />
                    <span className="break-all">{site.email}</span>
                  </a>
                  <p className="flex items-center gap-3 text-[14px] text-light/70">
                    <MapPin className="h-4 w-4 shrink-0 text-[#5FE0FF]" />
                    {site.location}
                  </p>
                </div>

                {wa ? (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline mt-7 w-full !text-[11px]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#5FE0FF]" />
                    WhatsApp us
                  </a>
                ) : null}
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="border border-light/12 bg-deep/20 p-7">
                <h2 className="eyebrow">Follow the studio</h2>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {site.socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex rounded-full border border-light/15 px-4 py-2 font-montserrat text-[10.5px] font-semibold uppercase tracking-[0.16em] text-light/70 transition-colors hover:border-cyan/50 hover:text-[#5FE0FF]"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="border border-light/12 bg-deep/20 p-7">
                <h2 className="eyebrow">What happens next</h2>
                <ol className="mt-6 flex flex-col gap-5">
                  {nextSteps.map((step, index) => (
                    <li key={step.title} className="flex gap-4">
                      <span className="font-montserrat text-[11px] font-semibold tracking-[0.2em] text-[#5FE0FF]/70">
                        0{index + 1}
                      </span>
                      <div>
                        <p className="font-montserrat text-[14px] font-bold text-cold">
                          {step.title}
                        </p>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-light/60">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
