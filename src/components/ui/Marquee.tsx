type MarqueeProps = {
  items: readonly string[];
  /** Seconds for one full loop. */
  speed?: number;
  reverse?: boolean;
  separator?: string;
  className?: string;
  itemClassName?: string;
};

/**
 * Infinite horizontal marquee.
 * The track holds the list twice and translates -50%, giving a seamless loop.
 * Animation is pure CSS so it also stops automatically for reduced-motion users.
 */
export function Marquee({
  items,
  speed = 34,
  reverse = false,
  separator = "✳",
  className,
  itemClassName,
}: MarqueeProps) {
  const loop = [...items, ...items];

  return (
    <div className={`mask-fade-x overflow-hidden ${className ?? ""}`} aria-hidden="true">
      <div
        className={`marquee-track ${reverse ? "marquee-track-reverse" : ""}`}
        style={{ animationDuration: `${speed}s` }}
      >
        {loop.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center">
            <span className={itemClassName ?? "font-montserrat text-[clamp(1.6rem,3.4vw,2.9rem)] font-extrabold uppercase tracking-[-0.02em]"}>
              {item}
            </span>
            <span className="mx-6 text-cyan/60 sm:mx-9">{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
