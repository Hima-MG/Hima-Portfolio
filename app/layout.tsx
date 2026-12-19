import type { Metadata, Viewport } from "next";
import { Geist, Inter, Manrope } from "next/font/google";
import { site } from "@/data/site";
import Navigation from "@/components/layout/Navigation";
import Cursor from "@/components/motion/Cursor";
import ScrollProgress from "@/components/motion/ScrollProgress";
import Loader from "@/components/motion/Loader";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s — Hima MG" },
  description: site.description,
  keywords: ["Hima MG", "Software Engineer Kerala", "Full-Stack Developer", "Next.js Developer", "Flutter Developer", "AI automation", "Digital product builder", "Supabase", "Firebase"],
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", url: site.url, siteName: "Hima MG", title: site.title, description: site.description },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#F7F9FC" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Software Engineer",
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin],
  address: { "@type": "PostalAddress", addressRegion: "Kerala", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geist.variable} ${inter.variable} ${manrope.variable}`}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem("hm-intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("no-intro")}catch(e){}` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <Loader />
        <ScrollProgress />
        <Navigation />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
