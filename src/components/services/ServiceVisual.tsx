import type { ServiceSlug } from "@/data/services";

/**
 * Abstract, code-drawn compositions — one per service.
 * These are brand visuals, not fake client mockups: no stock photo, no
 * invented project. They keep each service section visually distinct.
 */
export function ServiceVisual({ slug, accent }: { slug: ServiceSlug; accent: string }) {
  const halo = (
    <div
      className="pointer-events-none absolute inset-0 opacity-70"
      style={{
        background: `radial-gradient(70% 60% at 30% 20%, ${accent}22, transparent 70%)`,
      }}
      aria-hidden="true"
    />
  );

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-lightblue/12 bg-[linear-gradient(150deg,#0B2137,#071426_65%)]">
      {halo}
      <div className="pointer-events-none absolute inset-0 bg-grid-lines bg-[length:28px_28px] opacity-30" />

      {slug === "web-development" ? <WebComposition /> : null}
      {slug === "graphic-design" ? <GraphicComposition /> : null}
      {slug === "social-media" ? <SocialComposition /> : null}
      {slug === "digital-invitations" ? <InvitationComposition /> : null}
      {slug === "business-cards" ? <CardComposition /> : null}
    </div>
  );
}

function WebComposition() {
  return (
    <div className="absolute inset-0 grid place-items-center p-8">
      <div className="w-full max-w-sm">
        <div className="overflow-hidden rounded-xl border border-lightblue/20 bg-deep/70 shadow-2xl backdrop-blur">
          <div className="flex items-center gap-1.5 border-b border-lightblue/15 px-3 py-2.5">
            <span className="h-2 w-2 rounded-full bg-electric/70" />
            <span className="h-2 w-2 rounded-full bg-steel/60" />
            <span className="h-2 w-2 rounded-full bg-lightblue/30" />
          </div>
          <div className="space-y-3 p-4">
            <div className="h-3 w-2/3 rounded-full bg-gradient-to-r from-electric/80 to-steel/40" />
            <div className="h-2 w-full rounded-full bg-lightblue/15" />
            <div className="h-2 w-5/6 rounded-full bg-lightblue/15" />
            <div className="flex gap-2 pt-2">
              <div className="h-7 w-24 rounded-full bg-electric/80" />
              <div className="h-7 w-16 rounded-full border border-lightblue/25" />
            </div>
          </div>
        </div>
        <div className="ms-auto mt-3 w-1/3 overflow-hidden rounded-lg border border-lightblue/20 bg-deep/70">
          <div className="space-y-2 p-2.5">
            <div className="h-2 w-3/4 rounded-full bg-electric/60" />
            <div className="h-1.5 w-full rounded-full bg-lightblue/15" />
            <div className="h-1.5 w-2/3 rounded-full bg-lightblue/15" />
          </div>
        </div>
      </div>
    </div>
  );
}

function GraphicComposition() {
  const swatches = ["#38E1FF", "#397D98", "#A8C7D5", "#174B68"];
  return (
    <div className="absolute inset-0 p-8">
      <div className="flex h-full flex-col justify-between">
        <div className="relative h-1/2">
          <div className="absolute left-0 top-0 h-full w-3/5 rotate-[-6deg] rounded-2xl border border-lightblue/20 bg-deep/80 p-4">
            <span className="font-display text-3xl font-extrabold text-cool">Aa</span>
            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-lightblue/20" />
              <div className="h-1.5 w-4/5 rounded-full bg-lightblue/15" />
            </div>
          </div>
          <div className="absolute end-0 top-4 h-2/3 w-2/5 rotate-[5deg] rounded-2xl border border-electric/30 bg-electric/5" />
        </div>
        <div className="flex gap-2">
          {swatches.map((color) => (
            <span
              key={color}
              className="h-10 flex-1 rounded-lg border border-white/10"
              style={{ background: color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function SocialComposition() {
  return (
    <div className="absolute inset-0 grid place-items-center p-8">
      <div className="grid w-full max-w-[16rem] grid-cols-3 gap-2">
        {Array.from({ length: 9 }).map((_, index) => (
          <div
            key={index}
            className="aspect-square rounded-lg border border-lightblue/15"
            style={{
              background:
                index % 3 === 0
                  ? "linear-gradient(135deg,#38E1FF33,#174B68aa)"
                  : index % 4 === 0
                    ? "linear-gradient(135deg,#397D9833,#071426)"
                    : "rgba(168,199,213,0.06)",
            }}
          />
        ))}
      </div>
      <div className="pointer-events-none absolute bottom-7 flex items-center gap-2 rounded-full border border-lightblue/20 bg-midnight/80 px-3 py-1.5 backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-electric" />
        <span className="font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-lightblue/80">
          Instagram
        </span>
      </div>
    </div>
  );
}

function InvitationComposition() {
  return (
    <div className="absolute inset-0 grid place-items-center p-8">
      <div className="relative h-full max-h-[15rem] w-40 rounded-t-full rounded-b-2xl border border-lightblue/25 bg-deep/60 p-5 text-center backdrop-blur">
        <span className="mx-auto block h-px w-10 bg-electric/60" />
        <p className="mt-4 font-display text-[10px] font-semibold uppercase tracking-[0.24em] text-lightblue/70">
          You are invited
        </p>
        <p className="mt-3 font-display text-xl font-semibold italic text-cool">Grand</p>
        <p className="font-display text-xl font-semibold italic text-cool">Opening</p>
        <span className="mx-auto mt-4 block h-px w-14 bg-lightblue/25" />
        <div className="mt-4 flex justify-center gap-1.5">
          <span className="h-6 w-6 rounded-md border border-lightblue/20" />
          <span className="h-6 w-6 rounded-md border border-lightblue/20" />
          <span className="h-6 w-6 rounded-md border border-lightblue/20" />
        </div>
      </div>
      <span className="absolute end-8 top-6 h-14 w-4 rounded-full bg-electric/70" aria-hidden="true" />
    </div>
  );
}

function CardComposition() {
  return (
    <div className="absolute inset-0 grid place-items-center p-8">
      <div className="relative h-40 w-64">
        <div className="absolute inset-0 rotate-[-8deg] rounded-xl border border-lightblue/20 bg-lightblue/10" />
        <div className="absolute inset-0 rotate-[6deg] rounded-xl border border-electric/25 bg-deep/80 p-4 backdrop-blur">
          <div className="flex h-full flex-col justify-between">
            <div>
              <span className="font-display text-sm font-extrabold text-cool">Raqmi212</span>
              <div className="mt-2 space-y-1">
                <div className="h-1.5 w-24 rounded-full bg-lightblue/20" />
                <div className="h-1.5 w-16 rounded-full bg-lightblue/15" />
              </div>
            </div>
            <div className="flex items-end justify-between">
              <div className="space-y-1">
                <div className="h-1.5 w-20 rounded-full bg-lightblue/15" />
                <div className="h-1.5 w-14 rounded-full bg-lightblue/15" />
              </div>
              <span className="grid h-9 w-9 grid-cols-3 grid-rows-3 gap-[2px] rounded-md bg-lightblue/80 p-[3px]">
                {Array.from({ length: 9 }).map((_, index) => (
                  <span
                    key={index}
                    className={`rounded-[1px] ${index % 2 === 0 ? "bg-midnight" : "bg-transparent"}`}
                  />
                ))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
