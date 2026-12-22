import { Marquee } from "@/components/ui/Marquee";
import { useI18n } from "@/i18n/LanguageProvider";

/** Infinite brand marquee: DESIGN / DEVELOP / CREATE / CONNECT. */
export function MarqueeBand() {
  const { t } = useI18n();

  return (
    <div className="relative border-y border-lightblue/12 bg-[#050F1E] py-6">
      <Marquee items={t.hero.marquee} separator="·" />
    </div>
  );
}
