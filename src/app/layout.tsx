import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/layout/PageTransition";
import { Preloader } from "@/components/layout/Preloader";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

/** Update this once the production domain is live. */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://raqmi212.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Raqmi212 — Think. Create. Connect.",
    template: "%s | Raqmi212",
  },
  description:
    "Raqmi212 is a Moroccan creative digital agency. We transform ideas into meaningful digital experiences through creativity, design and technology.",
  keywords: [
    "Raqmi212",
    "creative digital agency",
    "Morocco",
    "web development",
    "graphic design",
    "branding",
    "social media management",
    "invitations design",
    "business cards",
  ],
  authors: [{ name: "Raqmi212" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Raqmi212",
    title: "Raqmi212 — Think. Create. Connect.",
    description:
      "A Moroccan creative digital agency turning ideas into meaningful digital experiences.",
    images: [{ url: "/logo.svg", width: 240, height: 240, alt: "Raqmi212" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Raqmi212 — Think. Create. Connect.",
    description:
      "A Moroccan creative digital agency turning ideas into meaningful digital experiences.",
    images: ["/logo.svg"],
  },
  alternates: { canonical: "/" },
  icons: { icon: "/logo.svg" },
};

export const viewport: Viewport = {
  themeColor: "#071426",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-night antialiased">
        <Preloader />
        <ScrollProgress />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[300] focus:rounded-full focus:bg-[#5FE0FF] focus:px-5 focus:py-3 focus:font-montserrat focus:text-[12px] focus:font-semibold focus:uppercase focus:tracking-[0.16em] focus:text-night"
        >
          Skip to content
        </a>
        <Navbar />
        <PageTransition>
          <main id="main">{children}</main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
