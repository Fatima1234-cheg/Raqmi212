import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { site, whatsappLink } from "@/lib/site";

export function CTASection() {
  const wa = whatsappLink(`Hello ${site.name}, I would like to discuss a project.`);

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[34rem] -translate-y-1/2 bg-[radial-gradient(60%_60%_at_50%_50%,rgba(23,75,104,0.6),transparent_70%)] blur-3xl" />
      <div className="container-x relative">
        <div className="relative overflow-hidden border border-light/12 bg-[linear-gradient(140deg,rgba(16,43,69,0.9),rgba(7,20,38,0.95))] px-6 py-16 text-center glow-cyan sm:px-14 sm:py-20">
          <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />

          <Reveal>
            <span className="eyebrow">Let&apos;s build something</span>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 className="display display-lg mx-auto mt-6 max-w-3xl text-balance text-cold">
              Have a project in mind?
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-light/75">
              Tell us what you are building. We will come back with a clear direction, a realistic
              plan and the right creative approach.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/contact" className="btn-primary group w-full sm:w-auto">
                Start a Project
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-[#5FE0FF]" />
                  WhatsApp
                </a>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <a
              href={`mailto:${site.email}`}
              className="mt-9 inline-flex items-center gap-3 text-[13.5px] text-light/70 transition-colors hover:text-cold"
            >
              <Mail className="h-4 w-4 text-[#5FE0FF]" />
              {site.email}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
