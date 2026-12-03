export type TimelineItem = {
  year: string;
  title: string;
  text: string;
};

export const aboutTimeline: TimelineItem[] = [
  {
    year: "2022",
    title: "La création d'AZ Solution",
    text: "AZ Solution SARL naît d'une volonté simple : accompagner concrètement les personnes et les entreprises au Cameroun, à commencer par la vente de matériaux et la plomberie."
  },
  {
    year: "2023",
    title: "L'ouverture à de nouveaux services",
    text: "Aux activités de construction s'ajoutent le forage de puits et l'aménagement, puis les cours de langues et le placement de personnel."
  },
  {
    year: "2024",
    title: "Un accompagnement complet",
    text: "L'auto-école et la branche immigration rejoignent l'offre, pour répondre à des besoins qui se succèdent souvent dans un même projet de vie."
  },
  {
    year: "Aujourd'hui",
    title: "Un interlocuteur unique",
    text: "Une équipe basée à Douala et Yaoundé, organisée pour suivre chaque dossier avec la même exigence, du premier échange jusqu'au suivi final."
  }
];

export type FounderProfile = {
  name: string;
  role: string;
  quote: string;
  bio: string;
  photoSrc: string;
};

export const founderProfile: FounderProfile = {
  name: "M. Wandji Loïck",
  role: "Fondateur & Directeur Général — AZ Solution SARL",
  quote:
    "Chaque démarche est un projet de vie. Notre engagement est de vous offrir un accompagnement clair, rigoureux et humain à chaque étape.",
  bio: "Fondateur d'AZ Solution SARL en 2022, M. Wandji Loïck dirige l'entreprise et ses pôles opérationnels (Accueil, Commercial, Technique et Suivi & Conseil) entre Douala et Yaoundé avec une exigence constante de sérieux et de proximité.",
  photoSrc: "/images/pdg-az.avif"
};

export const companyDepartments = [
  {
    title: "Service d'accueil",
    text: "Renseigne chaque visiteur, écoute son besoin et enregistre sa demande initiale."
  },
  {
    title: "Service commercial",
    text: "Conseille sur les matériaux, la plomberie, le forage de puits et l'aménagement, qualifie les dossiers et suit la relation client."
  },
  {
    title: "Service technique",
    text: "Gère les chantiers, le forage de puits, la pose de plomberie et les outils numériques de l'entreprise."
  },
  {
    title: "Service de suivi & conseil",
    text: "Accompagne le montage des pièces, le suivi des démarches et l'orientation jusqu'à l'aboutissement."
  }
] as const;

export type TestimonialMedia = {
  id: string;
  name: string;
  service: string;
  serviceSlug: string;
  quote: string;
  photoSrc: string;
  videoSrc: string;
  videoUrl?: string;
};

export const testimonialMedia: TestimonialMedia[] = [
  {
    id: "jean-paul",
    name: "Jean-Paul M.",
    service: "Vente de matériaux de construction",
    serviceSlug: "materiaux-de-construction",
    quote:
      "Les matériaux pour mon chantier ont été livrés dans les délais et à bon prix. Je recommande vivement AZ Solution.",
    photoSrc: "",
    videoSrc: ""
  },
  {
    id: "famille-tchoumi",
    name: "Famille Tchoumi",
    service: "Plomberie, forage de puits & aménagement",
    serviceSlug: "plomberie-puits-amenagement",
    quote:
      "L'installation de la plomberie de ma maison a été réalisée avec soin et dans les délais annoncés.",
    photoSrc: "",
    videoSrc: ""
  },
  {
    id: "m-ngono",
    name: "M. Ngono",
    service: "Plomberie, forage de puits & aménagement",
    serviceSlug: "plomberie-puits-amenagement",
    quote:
      "Une équipe sérieuse et disponible. Mon puits a été réalisé dans les délais annoncés.",
    photoSrc: "",
    videoSrc: ""
  }
];

export const teamImageSrc = "";
export const clientCities = [
  "Douala",
  "Yaoundé",
  "Autre ville (Cameroun)",
  "À l'étranger"
] as const;

export const availabilitySlots = [
  "Matin — 8h à 12h",
  "Après-midi — 12h à 17h",
  "Fin de journée — 17h à 18h",
  "Samedi — 8h à 13h"
] as const;
