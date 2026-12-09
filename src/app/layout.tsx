import type { Metadata, Viewport } from "next";
import "@fontsource-variable/hanken-grotesk";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ServiceWorkerRegistration } from "@/components/ServiceWorkerRegistration";

export const viewport: Viewport = {
  themeColor: "#f5f6f8",
};

export const metadata: Metadata = {
  title: {
    default: "Théo Alasseur-Dejoie | Contrôle interne, risques & data",
    template: "%s | Théo Alasseur-Dejoie"
  },
  description: "Portfolio de Théo Alasseur-Dejoie : contrôle interne et conformité LCB-FT chez Betclic, Mastère Spécialisé Management des Risques (IMR – KEDGE) et MSc AI Applied to Business (Eugenia).",
  keywords: ["Contrôle interne", "Risk management", "Conformité", "LCB-FT", "AML", "Data", "IA", "Power BI", "Python", "Bordeaux", "Paris"],
  authors: [{ name: "Théo Alasseur-Dejoie" }],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Théo A-D",
  },
  openGraph: {
    title: "Théo Alasseur-Dejoie | Contrôle interne, risques & data",
    description: "Contrôle interne, conformité LCB-FT et data. En alternance chez Betclic, Bordeaux.",
    type: "website",
    locale: "fr_FR",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <link rel="icon" type="image/svg+xml" href="/icons/icon.svg" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icons/icon-192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/icons/icon-512.png" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body
        className="antialiased"
      >
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
          Aller au contenu
        </a>
        {/* Navigation */}
        <Navigation />
        
        {/* Main content */}
        <main id="contenu" className="relative z-10">
          {children}
        </main>
        
        {/* Footer */}
        <Footer />
        
        <SmoothScroll />
        {/* PWA Service Worker */}
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
