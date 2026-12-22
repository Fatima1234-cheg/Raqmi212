import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Raqmi212 — Think. Create. Connect.",
  description:
    "Raqmi212 is a Moroccan creative digital agency building meaningful digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
