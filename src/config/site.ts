export type WhatsAppContact = {
  id: string;
  label: string;
  role: string;
  number: string;
};

export const siteConfig = {
  name: "AZ Solution",
  legalName: "AZ Solution SARL",
  agencyName: "AZ Solution Travel Agency",
  foundedYear: 2022,
  domain: "www.azsolutionsarl.com",
  logo: "/images/logo-az.jpg",
  headerLogo: "/images/logo-url.jpg",
  favicon: "/images/logo-url.jpg",
  description:
    "AZ Solution SARL vous accompagne en immigration et voyage, cours de langues, placement de personnel, puits et aménagement, immobilier et auto-école.",
  phoneDisplay: "+237 6 51 78 70 79",
  phoneHref: "tel:+237651787079",
  whatsappNumber: "237651787079",
  whatsappContacts: [
    {
      id: "chef-commercial",
      label: "Chef du service commercial",
      role: "Qualification et suivi des demandes",
      number: "237651787079"
    }
  ] satisfies WhatsAppContact[],
  whatsappMessage:
    "Bonjour AZ Solution, je souhaite obtenir des informations sur vos services.",
  email: "contact@azsolutionsarl.com",
  addressLines: ["Douala & Yaoundé, Cameroun"],
  googleMapsUrl: "",
  hours: "Lun. – Sam. : 8h – 18h",
  socials: {
    facebook: "",
    instagram: "",
    linkedin: ""
  }
} as const;

export function whatsappHref(
  message?: string,
  number: string = siteConfig.whatsappNumber
) {
  const text = encodeURIComponent(message ?? siteConfig.whatsappMessage);
  return `https://wa.me/${number}?text=${text}`;
}

export function mailtoHref(subject?: string) {
  return subject
    ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${siteConfig.email}`;
}
