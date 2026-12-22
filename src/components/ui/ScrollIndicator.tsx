import { ArrowDown } from "lucide-react";

/** Animated scroll cue used at the bottom of hero sections. */
export function ScrollIndicator({ label = "Scroll" }: { label?: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="relative flex h-11 w-6 items-start justify-center rounded-full border border-light/25 p-1.5">
        <span className="h-2 w-1 animate-scroll-dot rounded-full bg-cyan" />
      </span>
      <span className="flex items-center gap-2 font-montserrat text-[10px] font-semibold uppercase tracking-[0.32em] text-light/60">
        {label}
        <ArrowDown className="h-3 w-3" strokeWidth={1.5} />
      </span>
    </div>
  );
}
