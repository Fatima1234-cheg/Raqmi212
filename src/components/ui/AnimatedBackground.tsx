type AnimatedBackgroundProps = {
  /** Adds the blueprint grid on top of the gradients. */
  grid?: boolean;
  className?: string;
};

/**
 * Abstract animated background: slow drifting cyan/blue light pools, a subtle
 * vignette and an optional blueprint grid. Pure CSS so it never blocks paint.
 */
export function AnimatedBackground({ grid = true, className }: AnimatedBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,#123a5c_0%,#0a1c30_45%,#071426_100%)]" />

      {grid ? (
        <div className="absolute inset-0 grid-lines opacity-[0.5] [mask-image:radial-gradient(75%_60%_at_50%_35%,#000_10%,transparent_85%)]" />
      ) : null}

      <div className="absolute -left-[12%] top-[8%] h-[46vw] w-[46vw] rounded-full bg-[radial-gradient(circle,rgba(56,198,242,0.22),transparent_66%)] blur-3xl animate-float-slow" />
      <div
        className="absolute -right-[10%] top-[26%] h-[38vw] w-[38vw] rounded-full bg-[radial-gradient(circle,rgba(23,75,104,0.5),transparent_68%)] blur-3xl animate-float-slow"
        style={{ animationDelay: "-3.5s" }}
      />
      <div
        className="absolute bottom-[-14%] left-[26%] h-[40vw] w-[40vw] rounded-full bg-[radial-gradient(circle,rgba(95,224,255,0.16),transparent_70%)] blur-3xl animate-float-slow"
        style={{ animationDelay: "-6s" }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,20,38,0.35),rgba(7,20,38,0.85))]" />
    </div>
  );
}
