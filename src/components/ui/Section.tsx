import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`shell ${className ?? ""}`}>{children}</div>;
}

export function Section({
  children,
  id,
  className,
  bleed = false,
}: {
  children: ReactNode;
  id?: string;
  className?: string;
  /** When true, removes the vertical rhythm padding. */
  bleed?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative ${bleed ? "" : "py-20 sm:py-28 lg:py-32"} ${className ?? ""}`}
    >
      {children}
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "start" | "center";
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "start",
  className,
  titleClassName = "display-lg",
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${
        className ?? ""
      }`}
    >
      {eyebrow ? (
        <Reveal>
          <div
            className={`flex items-center gap-3 ${
              align === "center" ? "justify-center" : ""
            }`}
          >
            <span className="h-px w-8 bg-electric/60" />
            <span className="eyebrow">{eyebrow}</span>
          </div>
        </Reveal>
      ) : null}

      <Reveal delay={0.05}>
        <h2 className={`mt-5 ${titleClassName}`}>{title}</h2>
      </Reveal>

      {intro ? (
        <Reveal delay={0.12}>
          <p className="lead mt-6">{intro}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
