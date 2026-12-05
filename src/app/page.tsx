import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/Reveal";
import { Hero } from "@/components/home/Hero";
import { Ticker } from "@/components/home/Ticker";
import { Services } from "@/components/home/Services";
import { Process } from "@/components/home/Process";
import { Testimonials } from "@/components/home/Testimonials";
import { Strengths } from "@/components/home/Strengths";
import { ContactCta } from "@/components/home/ContactCta";

const homeTitle = "Matériaux, Plomberie & Services au Cameroun | AZ Solution";
const homeDescription =
  "Matériaux de construction, plomberie, forage, auto-école, placement, langues et immigration à Douala et Yaoundé. Demandez votre évaluation.";

export const metadata: Metadata = {
  title: {
    absolute: homeTitle
  },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: `https://${siteConfig.domain}`,
    siteName: siteConfig.legalName,
    title: homeTitle,
    description: homeDescription,
    images: [
      {
        url: `https://${siteConfig.domain}/images/hero.webp`,
        width: 1672,
        height: 941,
        alt: "AZ Solution SARL — matériaux, plomberie et services au Cameroun"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: [
      `https://${siteConfig.domain}/images/hero.webp`
    ]
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.legalName,
  description: siteConfig.description,
  foundingDate: String(siteConfig.foundedYear),
  areaServed: "Cameroun",
  address: [
    {
      "@type": "PostalAddress",
      addressLocality: "Douala",
      addressCountry: "CM"
    },
    {
      "@type": "PostalAddress",
      addressLocality: "Yaoundé",
      addressCountry: "CM"
    }
  ],
  telephone: siteConfig.phoneDisplay,
  email: siteConfig.email,
  url: `https://${siteConfig.domain}`,
  openingHours: siteConfig.hours,
  knowsAbout: [
    "Vente de matériaux de construction",
    "Plomberie, forage de puits et aménagement",
    "Auto-école",
    "Placement de personnel",
    "Cours de langues",
    "Immigration et visas"
  ]
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Ticker />
      <Services />
      <Reveal>
        <Process />
      </Reveal>
      <Reveal>
        <Testimonials />
      </Reveal>
      <Reveal>
        <Strengths />
      </Reveal>
      <Reveal>
        <ContactCta />
      </Reveal>
    </>
  );
}
