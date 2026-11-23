import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Erin — Graphic Designer & Visual Artist, Bangkok",
  description: "Erin is a Bangkok-based graphic designer and visual artist. Exploring thoughtful identities, expressive typography, and unexpected visual worlds.",
  openGraph: {
    title: "Erin — A curious mind. A different perspective.",
    description: "Graphic designer & visual artist based in Bangkok, Thailand.",
    type: "website",
    locale: "en_US",
  },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
