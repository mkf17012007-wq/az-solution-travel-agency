export type InfoBlock = {
  title: string;
  text: string;
  points: string[];
};

export type SubServiceLink = {
  title: string;
  href: string;
  description: string;
};

export type ServicePageData = {
  slug: string;
  title: string;
  eyebrow: string;
  lead: string;
  intro: string;
  image: string;
  blocks: InfoBlock[];
  highlights: string[];
  subServices?: SubServiceLink[];
  parent?: { title: string; href: string };
  faqs?: {
    question: string;
    answer: string;
  }[];
};

export const servicePages: Record<string, ServicePageData> = {
  "materiaux-de-construction": {
    slug: "materiaux-de-construction",
    title: "Vente de matériaux de construction",
    eyebrow: "Service phare — AZ Solution SARL",
    lead: "Tout ce qu'il faut pour vos chantiers : ciment, fer, sable, gravier, tôles et quincaillerie, pour particuliers et entreprises.",
    intro:
      "Un chantier réussi commence par des matériaux de qualité, disponibles au bon moment et au bon prix. Nous vous accompagnons dans le choix, la commande et la livraison de vos matériaux de construction. Notre expertise permet de conseiller sur les quantités nécessaires, les délais d'approvisionnement et les options de livraison adaptées à chaque type de projet.",
    image: "/images/services/materiaux-de-construction.webp",
    blocks: [
      {
        title: "Matériaux de base",
        text: "Nous fournissons les matériaux essentiels pour tous types de construction et de rénovation.",
        points: [
          "Ciment et liants",
          "Fer à béton et aciers",
          "Sable et gravier",
          "Blocs et briques"
        ]
      },
      {
        title: "Couverture et structure",
        text: "Une gamme complète pour la charpente, la couverture et la finition de vos ouvrages.",
        points: [
          "Tôles et accessoires de couverture",
          "Bois de charpente",
          "Poutrelles et profilés",
          "Quincaillerie et fixations"
        ]
      },
      {
        title: "Commande et livraison",
        text: "Nous organisons la mise à disposition et la livraison selon le volume et la localisation de votre chantier.",
        points: [
          "Devis détaillé avant commande",
          "Livraison sur site selon accord",
          "Conseil sur les quantités nécessaires",
          "Suivi jusqu'à la réception des matériaux"
        ]
      }
    ],
    highlights: [
      "Matériaux de qualité pour vos chantiers",
      "Devis clair avant commande",
      "Livraison organisée selon vos besoins",
      "Interlocuteur unique tout au long"
    ],
    faqs: [
      {
        question: "Quels matériaux proposez-vous ?",
        answer: "Nous fournissons ciment, fer, sable, gravier, tôles et quincaillerie pour tous types de chantiers."
      },
      {
        question: "Comment passer commande ?",
        answer: "Demandez un devis détaillé, nous organisons la livraison sur site selon vos besoins."
      },
      {
        question: "Quels sont les délais de livraison ?",
        answer: "Les délais varient selon la disponibilité des matériaux et votre localisation ; nous vous les indiquons dans le devis."
      }
    ]
  },
  "plomberie-puits-amenagement": {
    slug: "plomberie-puits-amenagement",
    title: "Plomberie, forage de puits & aménagement",
    eyebrow: "Plomberie, forage de puits & aménagement",
    lead: "Fourniture et pose de plomberie, forage de puits et aménagement de terrains, du devis à la remise des ouvrages.",
    intro:
      "Une installation fiable demande des matériaux adaptés, une pose soignée et un suivi rigoureux. Nous accompagnons les particuliers et les entreprises de l'étude du besoin jusqu'à la remise des ouvrages, pour la plomberie, le forage de puits et l'aménagement. Notre équipe analyse vos besoins techniques, vous conseille sur les meilleures solutions et vous accompagne de l'étude initiale jusqu'à la remise finale des ouvrages.",
    image: "/images/services/plomberie-puits-amenagement.webp",
    blocks: [
      {
        title: "Fourniture de matériel",
        text: "Nous fournissons les équipements et accessoires nécessaires à vos installations de plomberie.",
        points: [
          "Tuyaux et raccords",
          "Robinetterie et sanitaires",
          "Pompes et réservoirs",
          "Accessoires et joints"
        ]
      },
      {
        title: "Pose, installation et dépannage",
        text: "Nos équipes réalisent la pose selon les normes de votre site et assurent l'entretien comme le dépannage.",
        points: [
          "Installation sanitaire (habitat)",
          "Installation industrielle",
          "Raccordement aux réseaux et mise en service",
          "Diagnostic, dépannage et entretien préventif"
        ]
      },
      {
        title: "Forage de puits",
        text: "Nous réalisons le forage et la mise en place de puits pour l'approvisionnement en eau.",
        points: [
          "Forage et réalisation de puits",
          "Équipement et tubage",
          "Tests de débit",
          "Mise en service"
        ]
      },
      {
        title: "Aménagement de terrains",
        text: "Nous intervenons sur l'aménagement et la préparation de vos espaces extérieurs, avec devis et suivi.",
        points: [
          "Aménagement de terrains",
          "Travaux de maçonnerie et finitions",
          "Clôtures et remise en état",
          "Visite préalable et devis détaillé"
        ]
      }
    ],
    highlights: [
      "Fourniture et pose par la même équipe",
      "Plomberie, forage de puits et aménagement réunis",
      "Devis détaillé et visite préalable avant démarrage",
      "Suivi jusqu'à la remise des ouvrages"
    ]
  },
  "auto-ecole": {
    slug: "auto-ecole",
    title: "Auto-école",
    eyebrow: "Auto-école",
    lead: "Une formation structurée pour apprendre à conduire et préparer le passage du permis en toute confiance.",
    intro:
      "Notre auto-école accompagne les apprenants de la première leçon jusqu'à l'examen. Le programme est adapté à votre rythme, avec un suivi régulier de vos progrès. Nous proposons des formules adaptées à chaque niveau, du code de la route à la conduite pratique, en passant par le perfectionnement. Nos moniteurs qualifiés vous accompagnent à chaque étape de votre apprentissage.",
    image: "/images/services/auto-ecole.webp",
    blocks: [
      {
        title: "Formation",
        text: "La formation combine apprentissage théorique et mise en pratique progressive.",
        points: [
          "Code de la route et règles de circulation",
          "Conduite progressive en circulation",
          "Manœuvres et stationnement",
          "Préparation de l'examen pratique"
        ]
      },
      {
        title: "Véhicule et encadrement",
        text: "Les leçons se déroulent dans un véhicule adapté et avec un accompagnement personnalisé.",
        points: [
          "Véhicule d'apprentissage entretenu",
          "Moniteur présent à chaque séance",
          "Créneaux définis selon vos disponibilités",
          "Retour constructif après chaque leçon"
        ]
      },
      {
        title: "Déroulement et tarifs",
        text: "Les modalités de la formation sont expliquées avant l'inscription et le tarif est communiqué sur demande.",
        points: [
          "Inscription après échange sur votre situation",
          "Programme et nombre de séances précisés",
          "Tarif communiqué sur demande",
          "Accompagnement jusqu'au passage du permis"
        ]
      }
    ],
    highlights: [
      "Programme adapté à votre rythme",
      "Suivi des progrès à chaque séance",
      "Tarif communiqué sur demande",
      "Préparation à l'examen pratique"
    ],
    faqs: [
      {
        question: "Quelles formules proposez-vous ?",
        answer: "Nous adaptons le programme à votre rythme, du code de la route à la conduite pratique, en passant par le perfectionnement."
      },
      {
        question: "Comment s'inscrire ?",
        answer: "Contactez-nous pour un échange sur votre situation ; nous préciserons le programme et le nombre de séances."
      },
      {
        question: "Les tarifs sont-ils fixes ?",
        answer: "Le tarif est communiqué sur demande après étude de votre situation."
      }
    ]
  },
  placement: {
    slug: "placement",
    title: "Placement de personnel",
    eyebrow: "Placement de personnel",
    lead: "Mettre en relation les entreprises et les candidats, avec une méthode claire et un suivi des deux côtés.",
    intro:
      "Nous accompagnons les entreprises dans leur recherche de profils et les candidats dans leur démarche d'emploi. Notre rôle est de qualifier les besoins, de présenter des profils pertinents et de suivre les échanges jusqu'à la décision. Nous intervenons dans plusieurs secteurs (commerce, administration, bâtiment, restauration) et adaptons notre méthode à chaque recherche, en garantissant confidentialité et suivi des informations transmises.",
    image: "/images/services/placement.webp",
    blocks: [
      {
        title: "Volet entreprises",
        text: "Nous prenons le temps de comprendre votre besoin avant de vous proposer des candidats.",
        points: [
          "Définition du poste et du profil recherché",
          "Recherche et présélection de candidats",
          "Organisation des entretiens",
          "Suivi jusqu'à la décision finale"
        ]
      },
      {
        title: "Volet candidats",
        text: "Nous vous accompagnons dans la préparation de votre candidature et dans vos échanges avec les recruteurs.",
        points: [
          "Étude de votre parcours et de vos attentes",
          "Conseils pour le CV et la lettre de motivation",
          "Préparation aux entretiens",
          "Mise en relation avec des entreprises"
        ]
      },
      {
        title: "Secteurs et méthode",
        text: "Nous intervenons dans plusieurs secteurs et adaptons notre méthode à chaque recherche.",
        points: [
          "Commerce, administration et services",
          "Bâtiment et travaux d'aménagement",
          "Restauration et hôtellerie",
          "Profil recherché défini avant toute mise en relation"
        ]
      }
    ],
    highlights: [
      "Besoins qualifiés avant mise en relation",
      "Candidats et entreprises suivis",
      "Confidentialité des informations transmises",
      "Aucune garantie d'embauche : la décision revient à l'entreprise"
    ],
    faqs: [
      {
        question: "Dans quels secteurs intervenez-vous ?",
        answer: "Nous travaillons avec des entreprises du commerce, de l'administration, du bâtiment, de la restauration et d'autres secteurs."
      },
      {
        question: "Comment se déroule le processus de mise en relation ?",
        answer: "Nous définissons d'abord le poste et le profil recherché, puis nous vous présentons des candidats présélectionnés et suivons les échanges jusqu'à la décision finale."
      },
      {
        question: "Quels sont vos frais ?",
        answer: "Nos services sont gratuits pour les candidats ; les frais pour les entreprises font l'objet d'une convention sur mesure."
      }
    ]
  },
  "cours-de-langues": {
    slug: "cours-de-langues",
    title: "Cours de langues",
    eyebrow: "Cours de langues",
    lead: "Apprendre une langue pour étudier, travailler ou communiquer, à votre rythme et avec un suivi régulier.",
    intro:
      "Nos formations s'adressent aux débutants comme aux apprenants qui souhaitent consolider un niveau ou préparer un test. Le contenu est adapté à votre objectif et à votre niveau de départ. Nous proposons des cours en français, anglais, allemand et italien, avec une évaluation initiale pour déterminer votre niveau et des objectifs personnalisés pour chaque apprenant.",
    image: "/images/services/cours-de-langues.webp",
    blocks: [
      {
        title: "Langues proposées",
        text: "Nous proposons des cours dans plusieurs langues, avec une approche adaptée à votre projet.",
        points: ["Français", "Anglais", "Allemand", "Italien"]
      },
      {
        title: "Niveaux et objectifs",
        text: "Chaque parcours part d'une évaluation simple de votre niveau pour fixer des objectifs réalistes.",
        points: [
          "Du débutant au niveau avancé",
          "Expression orale et compréhension",
          "Écrit et vocabulaire professionnel",
          "Préparation aux tests (TOEFL, IELTS, TCF, TEF...)"
        ]
      },
      {
        title: "Organisation des cours",
        text: "Les séances sont organisées pour s'adapter à votre disponibilité et à votre rythme d'apprentissage.",
        points: [
          "Cours en présentiel",
          "Horaires définis avec le formateur",
          "Suivi pédagogique individuel",
          "Points de progrès réguliers"
        ]
      }
    ],
    highlights: [
      "Niveau de départ évalué avant l'inscription",
      "Objectifs clairs et suivi régulier",
      "Préparation aux tests selon votre projet",
      "Horaires et modalités à convenir"
    ],
    faqs: [
      {
        question: "Quelles langues proposez-vous ?",
        answer: "Nous proposons des cours en français, anglais, allemand et italien, avec des cours en présentiel ou à distance."
      },
      {
        question: "Comment se déroule une formation ?",
        answer: "Après une évaluation de votre niveau, nous définissons des objectifs personnalisés et un planning adapté à votre disponibilité."
      },
      {
        question: "Préparez-vous aux tests officiels ?",
        answer: "Oui, nous préparons aux tests TOEFL, IELTS, TCF, TEF et autres certifications selon votre projet."
      }
    ]
  },
  immigration: {
    slug: "immigration",
    title: "Immigration & voyage",
    eyebrow: "Service — AZ Solution SARL",
    lead: "Un seul interlocuteur pour préparer votre départ, constituer votre dossier et vous accompagner jusqu'à votre installation.",
    intro:
      "Étudier, travailler, rendre visite à un proche ou découvrir un nouveau pays : chaque projet suit une procédure précise. Nous vous expliquons les étapes, vérifions les pièces demandées et suivons votre dossier avec vous. Notre équipe vous aide à choisir la bonne destination, à préparer un dossier complet et à suivre votre demande jusqu'à aboutissement, que ce soit pour des études, un travail ou un court séjour.",
    image: "/images/services/immigration.webp",
    blocks: [
      {
        title: "Visas long et court séjour",
        text: "Nous vous orientons vers la catégorie de visa adaptée à votre situation : résidence permanente, études, travail, regroupement familial, tourisme, affaires ou séjour linguistique.",
        points: [
          "Visa d'études & résidence permanente",
          "Visa de travail & regroupement familial",
          "Visiteur, tourisme, affaires & court séjour",
          "Vérification des pièces et suivi du dossier"
        ]
      },
      {
        title: "Voyage, billetterie et hôtels",
        text: "La logistique du départ est préparée par notre pôle technique en parallèle des démarches administratives, pour un voyage organisé sereinement.",
        points: [
          "Réservation de vols et billetterie",
          "Réservation d'hôtels et hébergement",
          "Information sur les conditions d'entrée",
          "Préparation des documents de voyage"
        ]
      },
      {
        title: "Installation et suivi",
        text: "Notre accompagnement ne s'arrête pas à l'obtention du visa : nous vous aidons à préparer votre arrivée et vos premières démarches.",
        points: [
          "Recherche d'un logement",
          "Démarches administratives sur place",
          "Orientation vers nos autres services",
          "Points d'étape réguliers"
        ]
      }
    ],
    highlights: [
      "Analyse de votre situation avant toute recommandation",
      "Dossier vérifié pièce par pièce",
      "Délais et coûts expliqués avant engagement",
      "Suivi personnalisé jusqu'à l'installation"
    ],
    faqs: [
      {
        question: "Quels types de visas accompagnez-vous ?",
        answer: "Nous aidons pour les visas d'études, de travail, de regroupement familial, touristique, affaires et court séjour."
      },
      {
        question: "Quels sont les délais de traitement ?",
        answer: "Les délais varient selon le type de visa et le pays de destination (2 à 8 mois indicatifs), nous vous les expliquons avant tout engagement."
      },
      {
        question: "Aidez-vous également pour le logement à l'arrivée ?",
        answer: "Oui, nous vous accompagnons dans la recherche de logement et les premières démarches administratives sur place."
      }
    ],
    subServices: [
      {
        title: "Visa études",
        href: "/services/immigration/visa-etudes",
        description: "Préparer votre dossier d'études et votre départ dans de bonnes conditions."
      },
      {
        title: "Visa travail",
        href: "/services/immigration/visa-travail",
        description: "Réunir les justificatifs et suivre les étapes de votre demande."
      },
      {
        title: "Visiteur & court séjour",
        href: "/services/immigration/visa-visiteur",
        description: "Organiser un séjour temporaire et constituer le dossier adapté."
      }
    ]
  },
  "visa-etudes": {
    slug: "visa-etudes",
    title: "Visa études",
    eyebrow: "Immigration & voyage",
    lead: "De l'orientation du programme à la préparation du départ, nous structurons votre demande d'études à l'étranger.",
    intro:
      "Une demande de visa études repose sur un dossier complet et cohérent : choix de formation, justificatifs financiers, documents d'admission et préparation du départ. Nous vous aidons à y voir clair et à avancer étape par étape.",
    image: "/images/services/immigration.webp",
    parent: { title: "Immigration & voyage", href: "/services/immigration" },
    blocks: [
      {
        title: "Choisir un programme et une destination",
        text: "Nous vous orientons selon votre projet parmi nos principales destinations d'études (Canada, France, États-Unis, Allemagne, Italie, Belgique, Luxembourg, Chine, Turquie, Tunisie) avec des délais indicatifs de 3 à 6 mois.",
        points: [
          "Orientation vers une formation adaptée",
          "Vérification des conditions d'admission",
          "Calendrier des inscriptions et des demandes",
          "Liste des pièces à fournir"
        ]
      },
      {
        title: "Constituer le dossier en 3 étapes",
        text: "Chaque étape est suivie méthodiquement : admission, justificatifs provinciaux/administratifs (ex. CAQ) et demande de visa consulaire.",
        points: [
          "Lettre d'admission et documents scolaires",
          "Certificat provincial (ex. CAQ) et justificatifs financiers",
          "Formulaire consulaire et pièces d'identité",
          "Préparation de l'entretien si nécessaire"
        ]
      },
      {
        title: "Avant le départ",
        text: "Une fois la décision reçue, nous vous accompagnons dans l'organisation pratique de votre arrivée.",
        points: [
          "Réservation du vol",
          "Préparation du logement",
          "Information sur les démarches sur place",
          "Orientation vers nos cours de langues"
        ]
      }
    ],
    highlights: [
      "Dossier vérifié avant dépôt",
      "Calendrier clair des étapes",
      "Aucune promesse de résultat : chaque décision appartient à l'autorité compétente",
      "Accompagnement jusqu'au départ"
    ],
    faqs: [
      {
        question: "Quelles destinations proposez-vous pour les études ?",
        answer: "Nous orientons principalement vers le Canada, la France, les États-Unis, l'Allemagne, l'Italie, la Belgique, le Luxembourg, la Chine, la Tunisie et la Turquie, avec des délais indicatifs de 3 à 6 mois."
      },
      {
        question: "Dois-je déjà avoir un dossier d'admission ?",
        answer: "Non, nous pouvons vous orienter vers les établissements et vous aider à constituer votre dossier, depuis l'obtention de la lettre d'admission jusqu'au visa consulaire."
      },
      {
        question: "Aide-t-on à l'organisation du départ ?",
        answer: "Oui, nous vous accompagnons dans la réservation du vol, la préparation du logement et les démarches sur place avant votre départ."
      }
    ]
  },
  "visa-travail": {
    slug: "visa-travail",
    title: "Visa travail",
    eyebrow: "Immigration & voyage",
    lead: "Préparez votre mobilité professionnelle avec un dossier clair et un suivi adapté à votre situation.",
    intro:
      "Une demande de visa de travail implique souvent plusieurs intervenants : employeur, autorités administratives et services consulaires. Nous vous aidons à identifier les pièces attendues et à organiser les étapes dans le bon ordre.",
    image: "/images/services/immigration.webp",
    parent: { title: "Immigration & voyage", href: "/services/immigration" },
    blocks: [
      {
        title: "Vérifier l'éligibilité et les destinations",
        text: "Nous examinons votre profil pour les principales destinations de mobilité professionnelle (Canada, Dubaï, Bahreïn...) avec des délais indicatifs de 2 à 8 mois selon le pays.",
        points: [
          "Nature du contrat ou de l'offre de travail",
          "Qualifications et expérience professionnelle",
          "Conditions propres au pays de destination",
          "Orientation vers la bonne catégorie de visa"
        ]
      },
      {
        title: "Préparer le dossier",
        text: "Les documents sont rassemblés et contrôlés avant le dépôt de la demande.",
        points: [
          "Contrat ou lettre d'embauche",
          "Diplômes et attestations professionnelles",
          "Pièces d'identité et justificatifs",
          "Formulaires consulaires"
        ]
      },
      {
        title: "Suivi et installation",
        text: "Nous restons à vos côtés après la décision pour préparer votre départ et vos premières démarches.",
        points: [
          "Suivi de l'instruction du dossier",
          "Organisation du voyage",
          "Préparation de l'arrivée",
          "Orientation vers le logement ou l'auto-école"
        ]
      }
    ],
    highlights: [
      "Analyse de votre situation avant conseil",
      "Dossier contrôlé pièce par pièce",
      "Étapes et délais indicatifs expliqués",
      "Décision finale réservée aux autorités compétentes"
    ],
    faqs: [
      {
        question: "Quelles sont les destinations privilégiées pour un visa travail ?",
        answer: "Nous accompagnons principalement vers le Canada, Dubaï et Bahreïn, avec des délais indicatifs de 2 à 8 mois selon le pays."
      },
      {
        question: "Dois-je avoir une offre d'emploi préalable ?",
        answer: "Pour la plupart des visas travail, une offre d'emploi ou un contrat est requis ; nous vous aidons à identifier les exigences spécifiques au pays de destination."
      },
      {
        question: "Aidez-vous également pour le logement à l'arrivée ?",
        answer: "Oui, nous vous accompagnons dans les premières démarches et pouvons orienter vers des options de logement sur place."
      }
    ]
  },
  "visa-visiteur": {
    slug: "visa-visiteur",
    title: "Visiteur & court séjour",
    eyebrow: "Immigration & voyage",
    lead: "Un séjour temporaire bien préparé : dossier, documents de voyage et organisation sur place.",
    intro:
      "Visite familiale, tourisme ou séjour professionnel de courte durée : nous vous accompagnons dans la préparation de votre demande et dans l'organisation de votre voyage.",
    image: "/images/services/immigration.webp",
    parent: { title: "Immigration & voyage", href: "/services/immigration" },
    blocks: [
      {
        title: "Court séjour",
        text: "Nous identifions avec vous la procédure adaptée à la durée et au motif de votre séjour.",
        points: [
          "Visite familiale ou amicale",
          "Tourisme",
          "Déplacement professionnel temporaire",
          "Vérification de la durée autorisée"
        ]
      },
      {
        title: "Dossier et justificatifs",
        text: "Nous vous accompagnons dans la constitution d'un dossier complet et cohérent.",
        points: [
          "Lettre d'invitation le cas échéant",
          "Justificatifs d'hébergement et de ressources",
          "Pièces d'identité et photos",
          "Assurance et documents de voyage"
        ]
      },
      {
        title: "Organisation du voyage",
        text: "Une fois le visa obtenu, nous vous aidons à finaliser les aspects pratiques de votre séjour.",
        points: [
          "Réservation de vols",
          "Information sur les conditions d'entrée",
          "Préparation des documents à emporter",
          "Coordonnées utiles sur place"
        ]
      }
    ],
    highlights: [
      "Dossier adapté au motif du séjour",
      "Vérification des justificatifs",
      "Organisation du voyage",
      "Aucune promesse de délivrance du visa"
    ],
    faqs: [
      {
        question: "Quels motifs sont acceptés pour un visa court séjour ?",
        answer: "Nous accompagnons les visites familiales ou amicales, le tourisme, ainsi que les déplacements professionnels temporaires."
      },
      {
        question: "Combien de temps peut-on rester avec ce type de visa ?",
        answer: "La durée autorisée dépend du pays et du motif du séjour ; nous vérifions les conditions spécifiques avant toute demande."
      },
      {
        question: "Aide-t-on à l'organisation du voyage une fois le visa obtenu ?",
        answer: "Oui, nous vous aidons à réserver les vols, à fournir des informations sur les conditions d'entrée et à préparer les documents à emporter."
      }
    ]
  },
};

export const visaSlugs = ["visa-etudes", "visa-travail", "visa-visiteur"] as const;
