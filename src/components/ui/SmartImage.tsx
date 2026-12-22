"use client";

import Image from "next/image";
import { useState } from "react";

type SmartImageProps = {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  wrapperClassName?: string;
  priority?: boolean;
  /** Short label shown by the fallback if the visual cannot be loaded. */
  placeholderLabel?: string;
};

/**
 * Image with a designed fallback.
 * If a replaceable visual is missing, the layout stays intact and shows an
 * intentional placeholder instead of a broken image icon.
 */
export function SmartImage({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className = "",
  wrapperClassName = "",
  priority = false,
  placeholderLabel = "Raqmi212 — visual placeholder",
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <span className={`absolute inset-0 block overflow-hidden ${wrapperClassName}`}>
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(135deg,#102B45_0%,#071426_48%,#174B68_100%)]"
      />

      {failed ? (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center">
          <span className="h-8 w-8 rounded-full border border-cyan/40" />
          <span className="font-montserrat text-[10px] font-semibold uppercase tracking-[0.24em] text-light/50">
            {placeholderLabel}
          </span>
        </span>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className={`object-cover ${className}`}
        />
      )}
    </span>
  );
}
