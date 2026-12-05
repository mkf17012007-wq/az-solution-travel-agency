import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { CookieBanner } from "@/components/CookieBanner";
import { siteConfig } from "@/config/site";

const siteUrl = `https://${siteConfig.domain}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.azsolutionsarl.com"),
  title: "Matériaux & plomberie au Cameroun | AZ Solution",
  description:
    "Matériaux de construction, plomberie, forage, auto-école, placement, langues et immigration à Douala et Yaoundé. Demandez votre évaluation.",
  keywords: [
    "matériaux de construction Cameroun",
    "plomberie habitat industrie",
    "forage de puits",
    "aménagement",
    "auto-école",
    "cours de langues",
    "placement de personnel",
    "immigration",
    "AZ Solution",
    "Douala",
    "Yaoundé"
  ],
  authors: [{ name: siteConfig.legalName }],
  icons: {
    icon: siteConfig.favicon,
    shortcut: siteConfig.favicon,
    apple: siteConfig.favicon
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: siteConfig.legalName,
    title: "AZ Solution SARL — Matériaux de construction, plomberie et services au Cameroun",
    description: siteConfig.description,
    images: [
      {
        url: `${siteUrl}/images/og-az-solution.jpg`,
        width: 1200,
        height: 630,
        alt: "AZ Solution SARL — matériaux, plomberie et services au Cameroun"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "AZ Solution SARL — Matériaux de construction, plomberie et services au Cameroun",
    description: siteConfig.description,
    images: [`${siteUrl}/images/og-az-solution.jpg`]
  },
  robots: {
    index: true,
    follow: true
  },
  verification: {
    google: "aouD69t5Znn05OTKWWi1DXDi7DZwB6R4ZYVdaODoArM"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1128"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <a className="skip-link" href="#main">
          Aller au contenu
        </a>
        <CookieBanner />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <AnalyticsTracker />
      </body>
    </html>
  );
}
