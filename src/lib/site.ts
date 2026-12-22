/**
 * Central place for every brand-level value.
 * Update this file to re-brand the whole website.
 */
export const site = {
  name: "Raqmi212",
  tagline: "Think. Create. Connect.",
  message: "كنطورو الحضور الرقمي ديالك.",
  email: "raqmi212.agency@gmail.com",
  location: "Morocco",
  description:
    "Raqmi212 is a Moroccan creative digital agency turning ideas into meaningful digital experiences through creativity, design and technology.",

  /**
   * WhatsApp — clearly identifiable placeholder.
   * Replace with the agency's real WhatsApp number (international format, no "+").
   */
  whatsappNumber: "212600000000",

  /**
   * TODO: replace these with the agency's real profile URLs.
   * They are kept as platform entry points so that no fake account is invented.
   */
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Behance", href: "https://www.behance.net/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
  ],
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
] as const;

export const mailtoLink = `mailto:${site.email}`;

/** Build a wa.me link, or return null when no number is configured. */
export function whatsappLink(message?: string) {
  const number = site.whatsappNumber?.replace(/\D/g, "");
  if (!number) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}
