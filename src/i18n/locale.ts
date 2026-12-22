export const LOCALES = ["fr", "en", "ar"] as const;

export type Locale = (typeof LOCALES)[number];

/** A locale-aware string, e.g. `{ fr: "Bonjour", en: "Hello", ar: "أهلا" }`. */
export type L = Record<Locale, string>;

/** A locale-aware list of strings. */
export type LL = Record<Locale, string[]>;

export const LOCALE_META: Record<
  Locale,
  { label: string; short: string; dir: "ltr" | "rtl" }
> = {
  fr: { label: "Français", short: "FR", dir: "ltr" },
  en: { label: "English", short: "EN", dir: "ltr" },
  ar: { label: "الدارجة", short: "AR", dir: "rtl" },
};

export const DEFAULT_LOCALE: Locale = "fr";
