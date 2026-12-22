import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AnimatedBackground } from "@/components/ui/AnimatedBackground";
import { Reveal } from "@/components/ui/Reveal";

type PageHeroProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Optional small stat/meta line under the description. */
  meta?: React.ReactNode;
  backHref?: string;
  backLabel?: string;
  children?: React.ReactNode;
};

/** Shared hero for every inner page — keeps spacing and type in one place. */
export function PageHero({
  eyebrow,
  title,
  description,
  meta,
  backHref,
  backLabel = "Back home",
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44">
      <AnimatedBackground grid={false} />

      <div className="container-x relative">
        {backHref ? (
          <Reveal>
            <Link
              href={backHref}
              className="mb-9 inline-flex items-center gap-2 font-montserrat text-[10px] font-semibold uppercase tracking-[0.24em] text-light/55 transition-colors hover:text-cold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              {backLabel}
            </Link>
          </Reveal>
        ) : null}

        <Reveal>
          <span className="eyebrow inline-flex items-center gap-3">
            <span className="h-px w-10 bg-cyan/60" />
            {eyebrow}
          </span>
        </Reveal>

        <Reveal delay={0.06}>
          <h1 className="display display-xl mt-7 max-w-4xl text-balance text-cold">{title}</h1>
        </Reveal>

        {description ? (
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-2xl text-[15px] leading-relaxed text-light/75 sm:text-[17px]">
              {description}
            </p>
          </Reveal>
        ) : null}

        {meta ? (
          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-wrap items-center gap-x-10 gap-y-4">{meta}</div>
          </Reveal>
        ) : null}

        {children ? <div className="mt-12">{children}</div> : null}
      </div>
    </section>
  );
}
