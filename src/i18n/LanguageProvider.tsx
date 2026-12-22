import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  LOCALES,
  type L,
  type LL,
  type Locale,
} from "./locale";
import { UI, type UiCopy } from "./ui";

type I18nValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  isRtl: boolean;
  t: UiCopy;
  setLocale: (locale: Locale) => void;
  /** Resolve a locale-aware string. */
  pick: (value: L) => string;
  /** Resolve a locale-aware list of strings. */
  pickList: (value: LL) => string[];
};

const I18nContext = createContext<I18nValue | null>(null);

const STORAGE_KEY = "raqmi212.locale";

function readInitialLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored && (LOCALES as readonly string[]).includes(stored)) {
    return stored as Locale;
  }
  const browser = window.navigator.language?.slice(0, 2).toLowerCase();
  if (browser && (LOCALES as readonly string[]).includes(browser)) {
    return browser as Locale;
  }
  return DEFAULT_LOCALE;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale);

  const dir = LOCALE_META[locale].dir;

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = dir;
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale, dir]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      dir,
      isRtl: dir === "rtl",
      t: UI[locale],
      setLocale,
      pick: (v: L) => v[locale],
      pickList: (v: LL) => v[locale],
    }),
    [locale, dir, setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used inside <LanguageProvider>.");
  }
  return ctx;
}
