import { useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Globe } from "lucide-react";
import { LOCALES, LOCALE_META, type Locale } from "@/i18n/locale";
import { useI18n } from "@/i18n/LanguageProvider";
import { useState } from "react";

/** Compact FR / EN / AR selector with an accessible popover. */
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="relative" data-lang-switcher>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-label={t.common.language}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full border border-lightblue/20 bg-white/[0.03] px-3 py-2 font-display text-xs font-semibold uppercase tracking-[0.16em] text-cool/85 backdrop-blur transition-colors hover:border-electric/50 hover:text-cool"
      >
        <Globe className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
        {compact ? LOCALE_META[locale].short : LOCALE_META[locale].label}
      </button>

      <AnimatePresence>
        {open ? (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.ul
              id={id}
              role="listbox"
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="absolute end-0 z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-lightblue/15 bg-deep/95 p-1.5 shadow-2xl backdrop-blur-xl"
            >
              {LOCALES.map((code: Locale) => (
                <li key={code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={locale === code}
                    onClick={() => {
                      setLocale(code);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors ${
                      locale === code
                        ? "bg-electric/10 text-cool"
                        : "text-lightblue/80 hover:bg-white/[0.04] hover:text-cool"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className="font-display text-[11px] font-semibold tracking-widest text-electric/80">
                        {LOCALE_META[code].short}
                      </span>
                      {LOCALE_META[code].label}
                    </span>
                    {locale === code ? (
                      <Check className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                    ) : null}
                  </button>
                </li>
              ))}
            </motion.ul>
          </>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
