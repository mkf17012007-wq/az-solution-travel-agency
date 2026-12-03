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

export const metadata: Metadata = {
  title: {
    absolute: "AZ Solution SARL — Matériaux de construction, plomberie et services au Cameroun"
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: `https://${siteConfig.domain}`,
    siteName: siteConfig.legalName,
    title: "AZ Solution SARL — Matériaux de construction, plomberie et services au Cameroun",
    description: siteConfig.description,
    images: [
      {
        url: `https://${siteConfig.domain}/images/logo.png`,
        width: 382,
        height: 512,
        alt: "Logo AZ Solution SARL"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "AZ Solution SARL — Matériaux de construction, plomberie et services au Cameroun",
    description: siteConfig.description,
    images: [
      `https://${siteConfig.domain}/images/logo.png`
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
