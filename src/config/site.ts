export type WhatsAppContact = {
  id: string;
  label: string;
  role: string;
  number: string;
};

export const siteConfig = {
  name: "AZ Solution",
  legalName: "AZ Solution SARL",
  agencyName: "AZ Solution SARL",
  foundedYear: 2022,
  domain: "www.azsolutionsarl.com",
  logo: "/images/logo.webp",
  headerLogo: "/images/logo.webp",
  favicon: "/images/logo.png",
  description:
    "AZ Solution SARL vous accompagne dans la vente de matériaux de construction, la plomberie, le forage de puits et l'aménagement, l'auto-école, le placement de personnel, les cours de langues et l'immigration.",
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
  email: "info@azsolutionsarl.com",
  addressLines: ["Douala & Yaoundé, Cameroun"],
  googleMapsUrl: "https://www.google.com/maps/place/AZ+Solution+Travel+Agency/@3.8343896,11.491429,17z/data=!4m6!3m5!1s0x108bcf62a2f480cd:0xf04539cdd0253c6f!8m2!3d3.8343896!4d11.491429!16s%2Fg%2F11_1r7gk15?authuser=0&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
  hours: "Lun. à Sam. : 8h à 18h",
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=61571910947406",
    instagram: "",
    linkedin: "https://www.linkedin.com/company/az-solution-sarl/",
    tiktok: "https://www.tiktok.com/@azsolution_travel_agency"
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
