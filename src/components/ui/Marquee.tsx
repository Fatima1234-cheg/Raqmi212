type MarqueeProps = {
  items: string[];
  /** Separator glyph rendered between items. */
  separator?: string;
  className?: string;
};

/** Infinite horizontal marquee (duplicated track for a seamless loop). */
export function Marquee({ items, separator = "•", className }: MarqueeProps) {
  const loop = (
    <div className="flex shrink-0 items-center">
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className="flex items-center">
          <span className="px-8 font-display text-[clamp(1.4rem,3.4vw,2.6rem)] font-extrabold uppercase tracking-[-0.01em] text-cool/90">
            {item}
          </span>
          <span className="text-electric/70" aria-hidden="true">
            {separator}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee-mask overflow-hidden ${className ?? ""}`} aria-hidden="true">
      <div className="marquee-track">
        {loop}
        {loop}
      </div>
    </div>
  );
}
