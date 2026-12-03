export type IconKey =
  | "plane"
  | "globe"
  | "users"
  | "droplet"
  | "home"
  | "car"
  | "check"
  | "star"
  | "shield";

export type Service = {
  slug: string;
  title: string;
  description: string;
  icon: IconKey;
  href: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "materiaux-de-construction",
    title: "Vente de matériaux de construction",
    description:
      "Ciment, fer, sable, gravier, tôles et quincaillerie : tout pour vos chantiers, particuliers et entreprises.",
    icon: "shield",
    href: "/services/materiaux-de-construction",
    featured: true
  },
  {
    slug: "plomberie-puits-amenagement",
    title: "Plomberie, forage de puits & aménagement",
    description:
      "Fourniture et pose de plomberie, forage de puits, aménagement de terrains et travaux de maçonnerie pour particuliers et entreprises.",
    icon: "droplet",
    href: "/services/plomberie-puits-amenagement"
  },
  {
    slug: "auto-ecole",
    title: "Auto-école",
    description:
      "Formation complète de conducteurs, de l'apprentissage au passage du permis.",
    icon: "car",
    href: "/services/auto-ecole"
  },
  {
    slug: "placement",
    title: "Placement de personnel",
    description:
      "Mise en relation entre entreprises à la recherche de profils et candidats qualifiés.",
    icon: "users",
    href: "/services/placement"
  },
  {
    slug: "cours-de-langues",
    title: "Cours de langues",
    description:
      "Français, anglais, allemand, italien et préparation aux tests de langue.",
    icon: "globe",
    href: "/services/cours-de-langues"
  },
  {
    slug: "immigration",
    title: "Immigration & voyage",
    description:
      "Visas long et court séjour, assistance, billetterie et accompagnement jusqu'à l'installation.",
    icon: "plane",
    href: "/services/immigration"
  }
];

export type Step = {
  title: string;
  description: string;
};

export const steps: Step[] = [
  {
    title: "Prise de contact",
    description:
      "Vous nous présentez votre projet par téléphone, WhatsApp ou via le formulaire."
  },
  {
    title: "Évaluation",
    description:
      "Nous analysons votre situation et identifions la solution la plus adaptée."
  },
  {
    title: "Proposition & devis",
    description:
      "Vous recevez un plan clair : étapes, délais indicatifs et coûts, sans surprise."
  },
  {
    title: "Accompagnement",
    description:
      "Nous traitons votre demande et vous guidons à chaque étape des démarches."
  },
  {
    title: "Suivi",
    description:
      "Nous restons à vos côtés jusqu'à l'aboutissement de votre projet."
  }
];

export type Testimonial = {
  quote: string;
  name: string;
  service: string;
  serviceSlug: string;
  city?: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Les matériaux pour mon chantier ont été livrés dans les délais et à bon prix. Une équipe sérieuse et disponible.",
    name: "Jean-Paul M.",
    service: "Vente de matériaux de construction",
    serviceSlug: "materiaux-de-construction"
  },
  {
    quote:
      "L'installation de la plomberie de ma maison a été réalisée avec soin et dans les délais annoncés.",
    name: "Famille Tchoumi",
    service: "Plomberie, forage de puits & aménagement",
    serviceSlug: "plomberie-puits-amenagement"
  },
  {
    quote:
      "Une équipe sérieuse et disponible. Mon puits a été réalisé dans les délais annoncés.",
    name: "M. Ngono",
    service: "Plomberie, forage de puits & aménagement",
    serviceSlug: "plomberie-puits-amenagement"
  },
  {
    quote:
      "J'ai trouvé exactement ce qu'il fallait pour mon projet d'auto-école. Le moniteur était patient et professionnel.",
    name: "Claire S.",
    service: "Auto-école",
    serviceSlug: "auto-ecole",
    city: "Douala"
  },
  {
    quote:
      "Des cours d'anglais excellents avec un suivi personnalisé. J'ai pu progresser rapidement grâce à l'évaluation initiale.",
    name: "Dr. Robert K.",
    service: "Cours de langues",
    serviceSlug: "cours-de-langues",
    city: "Yaoundé"
  },
  {
    quote:
      "L'accompagnement pour mon visa travail a été impeccable. Toutes les étapes étaient claires et j'ai pu partir serein.",
    name: "Sarah L.",
    service: "Immigration & voyage",
    serviceSlug: "immigration",
    city: "Douala"
  }
];

export type Strength = {
  title: string;
  description: string;
  icon: IconKey;
};

export const strengths: Strength[] = [
  {
    title: "Depuis 2022",
    description:
      "Une expérience concrète de l'accompagnement des particuliers et des entreprises.",
    icon: "star"
  },
  {
    title: "Expertise multisectorielle",
    description:
      "Six domaines complémentaires réunis sous un même toit, pour un parcours sans rupture.",
    icon: "globe"
  },
  {
    title: "Accompagnement humain",
    description:
      "Un interlocuteur dédié, attentif à votre situation et à vos contraintes.",
    icon: "users"
  },
  {
    title: "Transparence totale",
    description:
      "Des étapes, des délais et des coûts expliqués clairement, avant tout engagement.",
    icon: "shield"
  }
];

export const heroChips: string[] = [
  "Accompagnement de A à Z",
  "Démarches simplifiées",
  "Suivi personnalisé"
];

export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "À propos", href: "/a-propos" },
  { label: "Témoignages", href: "/temoignages" },
  { label: "Contact", href: "/contact" }
];
