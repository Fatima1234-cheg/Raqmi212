import type { L } from "@/i18n/locale";

/** Single source of truth for brand information and contact details. */
export const site = {
  name: "Raqmi212",
  nameLatin: "Raqmi212",
  slogan: "Think. Create. Connect.",
  tagline: {
    fr: "مشروعك يستاهل يبان.",
    en: "مشروعك يستاهل يبان.",
    ar: "مشروعك يستاهل يبان.",
  } satisfies L,
  email: "raqmi212.agency@gmail.com",
  facebook: "https://web.facebook.com/profile.php?id=61597474604719",
  tiktok: "https://www.tiktok.com/@rami212126?_r=1&_t=ZS-9CS56sAwc2G",
  instagram: "https://www.instagram.com/raqmi212/",
  instagramHandle: "@raqmi212",
  location: { fr: "Maroc", en: "Morocco", ar: "المغرب" } satisfies L,
  url: import.meta.env.VITE_SITE_URL ?? "https://raqmi212.com",
};

export type NavItem = { key: "home" | "about" | "services" | "portfolio" | "contact"; to: string };

export const NAV_ITEMS: NavItem[] = [
  { key: "home", to: "/" },
  { key: "about", to: "/about" },
  { key: "services", to: "/services" },
  { key: "portfolio", to: "/portfolio" },
  { key: "contact", to: "/contact" },
];

/** Builds a `mailto:` link, optionally with a prefilled subject and body. */
export function mailtoLink(subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${site.email}${query ? `?${query}` : ""}`;
}
