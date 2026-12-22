import { useState } from "react";
import { ImageOff } from "lucide-react";

type SmartImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** Aspect ratio utility, e.g. "aspect-[4/3]". */
  ratio?: string;
  priority?: boolean;
  sizes?: string;
};

/**
 * Image with lazy loading and a designed, honest fallback.
 *
 * If a project image has not been added yet, we never invent a visual:
 * a neutral placeholder is shown instead, so layouts never look broken.
 */
export function SmartImage({
  src,
  alt,
  className,
  imgClassName,
  ratio = "aspect-[4/3]",
  priority = false,
  sizes,
}: SmartImageProps) {
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  return (
    <div className={`relative overflow-hidden bg-deep/60 ${ratio} ${className ?? ""}`}>
      {state !== "error" ? (
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setState("ready")}
          onError={() => setState("error")}
          className={`h-full w-full object-cover transition-opacity duration-700 ${
            state === "ready" ? "opacity-100" : "opacity-0"
          } ${imgClassName ?? ""}`}
        />
      ) : null}

      {state !== "ready" ? (
        <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(135deg,#0B2137,#071426_60%)]">
          <div className="pointer-events-none absolute inset-0 bg-grid-lines bg-[length:26px_26px] opacity-40" />
          <div className="relative flex flex-col items-center gap-2 px-6 text-center">
            <ImageOff className="h-5 w-5 text-lightblue/50" aria-hidden="true" />
            <span className="font-display text-[11px] font-semibold uppercase tracking-label text-lightblue/55">
              {alt}
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
