import { Marquee } from "@/components/ui/Marquee";

const words = ["Design", "Develop", "Create", "Connect"] as const;

/** Full-bleed marquee band: filled row + outlined row in reverse. */
export function MarqueeBand() {
  return (
    <section className="relative overflow-hidden border-y border-light/10 bg-[#050E1A] py-9 sm:py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_120%_at_50%_50%,rgba(23,75,104,0.5),transparent_70%)]" />

      <div className="relative flex flex-col gap-2">
        <Marquee items={words} speed={30} itemClassName="font-montserrat text-[clamp(1.5rem,3.2vw,2.6rem)] font-extrabold uppercase tracking-[-0.02em] text-cold" />

        <Marquee
          items={words}
          speed={38}
          reverse
          separator="/"
          itemClassName="font-montserrat text-[clamp(1.5rem,3.2vw,2.6rem)] font-extrabold uppercase tracking-[-0.02em] text-transparent [-webkit-text-stroke:1px_rgba(168,199,213,0.35)]"
        />
      </div>
    </section>
  );
}
