import { values } from "@/data/about";
import { Reveal } from "@/components/ui/Reveal";

export function ValuesGrid() {
  return (
    <div className="grid gap-px overflow-hidden border border-light/10 bg-light/10 sm:grid-cols-2">
      {values.map((value, index) => (
        <Reveal key={value.title} delay={index * 0.07} className="h-full">
          <div className="group relative h-full bg-night p-8 transition-colors duration-500 hover:bg-[#0B1F35] sm:p-10">
            <span className="font-montserrat text-[11px] font-semibold tracking-[0.3em] text-[#5FE0FF]/70">
              0{index + 1}
            </span>

            <h3 className="mt-7 font-montserrat text-[24px] font-bold text-cold sm:text-[28px]">
              {value.title}
            </h3>

            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-light/65">
              {value.description}
            </p>

            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[2px] w-0 bg-[linear-gradient(90deg,#5FE0FF,transparent)] transition-all duration-700 group-hover:w-full"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(56,198,242,0.22),transparent_70%)] opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
            />
          </div>
        </Reveal>
      ))}
    </div>
  );
}
