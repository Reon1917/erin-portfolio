import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Erin / Palae Thwe — Graphic Design & Visual Communication",
  description: "Selected branding, packaging, visual design, and illustration by Palae Thwe (Erin), a Creative Communication Design graduate from Assumption University.",
  openGraph: { title: "Erin / Palae Thwe — Selected Work", description: "Brand identities, thoughtful packaging, and visual stories. Explore Erin’s design portfolio.", type: "website", locale: "en_US" },
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }
