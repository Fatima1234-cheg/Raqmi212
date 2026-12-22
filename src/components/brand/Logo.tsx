"use client";

import { useId } from "react";

type LogoMarkProps = {
  className?: string;
  /** Renders the subtle outer ring used on dark backgrounds. */
  ring?: boolean;
  title?: string;
};

/**
 * Raqmi212 brand mark.
 *
 * Rebuilt as vector so it stays crisp at every size. The original artwork is
 * drop-in replaceable: swap `public/logo.svg` (used for `<img>`/favicon/OG) and
 * this component renders the same visual language in the app.
 */
export function LogoMark({ className, ring = true, title = "Raqmi212" }: LogoMarkProps) {
  const uid = useId().replace(/:/g, "");
  const bgId = `raqmi-bg-${uid}`;
  const cyanId = `raqmi-cyan-${uid}`;
  const clipId = `raqmi-clip-${uid}`;

  return (
    <svg
      viewBox="0 0 240 240"
      role="img"
      aria-label={title}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id={bgId} cx="76%" cy="86%" r="96%">
          <stop offset="0%" stopColor="#1C6EA8" />
          <stop offset="36%" stopColor="#0E3B60" />
          <stop offset="100%" stopColor="#050F1E" />
        </radialGradient>
        <linearGradient id={cyanId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#79E8FF" />
          <stop offset="100%" stopColor="#22C3F0" />
        </linearGradient>
        <clipPath id={clipId}>
          <circle cx="120" cy="120" r="120" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <rect width="240" height="240" fill={`url(#${bgId})`} />

        {/* Letter R */}
        <g
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="23"
          strokeLinecap="square"
          strokeLinejoin="miter"
        >
          <path d="M74 170 V84 H124 A30 30 0 0 1 124 144 H74" />
          <path d="M112 148 L148 171" />
        </g>

        {/* Cyan corner bracket */}
        <path
          d="M148 86 H196 V156"
          fill="none"
          stroke={`url(#${cyanId})`}
          strokeWidth="21"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />

        {/* Accent diamonds */}
        <g fill={`url(#${cyanId})`}>
          <rect x="131" y="95" width="13" height="13" transform="rotate(45 137.5 101.5)" />
          <rect x="150" y="95" width="13" height="13" transform="rotate(45 156.5 101.5)" />
        </g>

        {/* Arabic-styled numeral curl */}
        <g fill={`url(#${cyanId})`}>
          <path
            fillRule="evenodd"
            d="M150 116 a34 34 0 1 0 0 68 a34 34 0 1 0 0 -68 Z M150 133 a17 17 0 1 1 0 34 a17 17 0 1 1 0 -34 Z"
          />
          <rect x="163" y="84" width="21" height="62" rx="2" />
        </g>
        <path
          d="M126 181 C116 193 106 199 93 199"
          fill="none"
          stroke={`url(#${cyanId})`}
          strokeWidth="17"
          strokeLinecap="round"
        />

        {ring ? (
          <circle
            cx="120"
            cy="120"
            r="117.5"
            fill="none"
            stroke="rgba(168,199,213,0.28)"
            strokeWidth="2"
          />
        ) : null}
      </g>
    </svg>
  );
}

type LogoProps = {
  className?: string;
  markClassName?: string;
  showTagline?: boolean;
  wordClassName?: string;
};

export function Logo({
  className,
  markClassName = "h-10 w-10",
  showTagline = false,
  wordClassName,
}: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <LogoMark className={markClassName} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-montserrat text-[19px] font-extrabold tracking-[-0.02em] text-cold ${
            wordClassName ?? ""
          }`}
        >
          Raqmi<span className="text-[#5FE0FF]">212</span>
        </span>
        {showTagline ? (
          <span className="mt-1 font-montserrat text-[9px] font-semibold uppercase tracking-[0.34em] text-light/60">
            Think. Create. Connect.
          </span>
        ) : null}
      </span>
    </span>
  );
}
