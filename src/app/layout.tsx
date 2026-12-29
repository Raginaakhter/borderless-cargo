import type { Metadata, Viewport } from "next";
import { Onest, Righteous } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { CookieBanner } from "@/components/cookie-banner";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MotionProvider } from "@/components/motion";
import { JsonLd } from "@/components/ui";
import { site } from "@/data/site";
import "./globals.css";

const onest = Onest({ variable: "--font-onest", subsets: ["latin"] });
const righteous = Righteous({ variable: "--font-righteous", subsets: ["latin"], weight: "400" });
// Onest has no taka sign, so this file carries just that one character (Noto Sans Bengali).
const takaSign = localFont({ src: "../fonts/taka.woff2", variable: "--font-taka", preload: false, adjustFontFallback: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  applicationName: site.name,
};

export const viewport: Viewport = { themeColor: "#006a4e" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-AU" data-scroll-behavior="smooth" className={`${onest.variable} ${righteous.variable} ${takaSign.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <noscript><style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style></noscript>
        <a href="#main" className="fixed left-3 top-3 z-[60] -translate-y-24 rounded-xl bg-red px-4 text-white py-3 font-semibold focus:translate-y-0">Skip to content</a>
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
          <CookieBanner />
        </MotionProvider>
        <JsonLd data={{ "@type": "Organization", name: site.name, url: site.url, slogan: site.tagline, areaServed: ["Australia", "Bangladesh"] }} />
      </body>
    </html>
  );
}
