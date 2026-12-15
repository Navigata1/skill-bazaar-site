import type { Metadata, Viewport } from "next";
import { Header, Footer } from "@/components/site-chrome";
import { CANONICAL } from "@/lib/data";
import "./globals.css";
import "./gallery.css";
const description =
  "Search 50 Uncle Bob skills and three Memory Mastery skills by task. Copy a prompt, read the source or explore Forge 50 and the full Island Development Crew catalog.";
export const metadata: Metadata = {
  title: {
    default: "Skill Bazaar · Explore 53 agent skills",
    template: "%s | Skill Bazaar",
  },
  description,
  metadataBase: new URL(CANONICAL),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Skill Bazaar · Explore 53 agent skills",
    description,
    url: CANONICAL,
    siteName: "Skill Bazaar",
    type: "website",
    images: [
      {
        url: "/archipelago-23.webp",
        alt: "A lighthouse above the islands of Skill Bazaar",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/archipelago-23.webp"],
    title: "Skill Bazaar · Explore 53 agent skills",
    description,
  },
  manifest: "/site.webmanifest",
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
};
export const viewport: Viewport = {
  themeColor: "#061318",
  colorScheme: "dark",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
