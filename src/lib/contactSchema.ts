import { siteConfig } from "@/config/site";
import { services } from "@/content/home";
import { availabilitySlots, clientCities } from "@/content/pages";

export type FormMode =
  | "contact"
  | "materiaux-de-construction"
  | "cours-de-langues"
  | "auto-ecole"
  | "placement"
  | "immigration"
  | "plomberie-puits-amenagement";

export const FORM_MODE_LABELS: Record<FormMode, string> = {
  contact: "Demande de contact & évaluation",
  "materiaux-de-construction":
    "Demande de devis — Vente de matériaux de construction",
  "cours-de-langues": "Inscription — Cours de langues",
  "auto-ecole": "Inscription — Auto-école",
  placement: "Candidature / Besoin — Placement de personnel",
  immigration: "Demande d'accompagnement — Immigration & voyage",
  "plomberie-puits-amenagement":
    "Demande de devis — Plomberie, forage de puits & aménagement"
};

export type InquiryDetails = Record<string, string>;

export type ValidatedInquiry = {
  mode: FormMode;
  modeLabel: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  serviceSlugs: string[];
  serviceTitles: string[];
  slot: string;
  note: string;
  details: InquiryDetails;
};

export type ValidationResult =
  | { ok: true; data: ValidatedInquiry }
  | { ok: false; error: string; fieldErrors: Record<string, string> };

const validModes = new Set<FormMode>([
  "contact",
  "materiaux-de-construction",
  "cours-de-langues",
  "auto-ecole",
  "placement",
  "immigration",
  "plomberie-puits-amenagement"
]);

const serviceMap = new Map(services.map((service) => [service.slug, service.title]));
const slotSet = new Set<string>(availabilitySlots);
const citySet = new Set<string>(clientCities);

const DETAIL_LABELS: Record<string, string> = {
  projectType: "Type de projet",
  materialsNeeded: "Matériaux recherchés",
  deliveryLocation: "Lieu de livraison",
  quantity: "Quantités estimées",
  language: "Langue souhaitée",
  level: "Niveau estimé",
  objective: "Objectif",
  trainingType: "Formule souhaitée",
  availability: "Disponibilités",
  experience: "Expérience de conduite",
  profile: "Vous êtes",
  sector: "Secteur d'activité",
  position: "Poste ou profil concerné",
  destination: "Destination envisagée",
  visaType: "Type de visa / séjour",
  timeline: "Calendrier prévu",
  workType: "Type de travaux",
  siteLocation: "Quartier / localisation du chantier",
  siteStatus: "État du terrain"
};

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 && /^[+\d\s().-]+$/.test(phone);
}

/**
 * Validates and normalizes incoming contact and dedicated service form payloads.
 */
export function validateInquiry(raw: unknown): ValidationResult {
  if (!raw || typeof raw !== "object") {
    return {
      ok: false,
      error: "Requête invalide.",
      fieldErrors: {}
    };
  }

  const input = raw as Record<string, unknown>;
  const fieldErrors: Record<string, string> = {};

  const rawMode = cleanText(input.mode, 40) as FormMode;
  const mode: FormMode = validModes.has(rawMode) ? rawMode : "contact";

  const name = cleanText(input.name, 120);
  const phone = cleanText(input.phone, 40);
  const email = cleanText(input.email, 160);
  const city = cleanText(input.city, 80);
  const slot = cleanText(input.slot, 80);
  const note = cleanText(input.note, 3000);

  if (name.length < 2) {
    fieldErrors.name = "Veuillez renseigner votre nom complet.";
  }

  if (!isValidPhone(phone)) {
    fieldErrors.phone = "Veuillez indiquer un numéro de téléphone valide.";
  }

  if (email && !isValidEmail(email)) {
    fieldErrors.email = "L'adresse e-mail saisie semble invalide.";
  }

  if (!city || !citySet.has(city)) {
    fieldErrors.city = "Veuillez indiquer votre ville (bureau de suivi).";
  }

  const rawServices = Array.isArray(input.services) ? input.services : [];
  const serviceSlugs = Array.from(
    new Set(
      rawServices
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim())
        .filter((slug) => serviceMap.has(slug))
    )
  );

  if (mode !== "contact" && serviceSlugs.length === 0 && serviceMap.has(mode)) {
    serviceSlugs.push(mode);
  }

  if (serviceSlugs.length === 0) {
    fieldErrors.services = "Veuillez sélectionner au moins un service.";
  }

  if (mode === "contact" && !slot) {
    fieldErrors.slot = "Veuillez choisir un créneau horaire.";
  } else if (slot && !slotSet.has(slot)) {
    fieldErrors.slot = "Le créneau horaire sélectionné n'est pas valide.";
  }

  const rawDetails =
    input.details && typeof input.details === "object"
      ? (input.details as Record<string, unknown>)
      : {};

  const details: InquiryDetails = {};
  const assignDetail = (key: string, max = 160, required = false, errMsg?: string) => {
    const val = cleanText(rawDetails[key], max);
    if (val) {
      details[key] = val;
    } else if (required) {
      fieldErrors[key] = errMsg ?? "Ce champ est requis.";
    }
  };

  if (mode === "materiaux-de-construction") {
    assignDetail("projectType", 100, true, "Veuillez préciser le type de projet.");
    assignDetail("materialsNeeded", 240, true, "Veuillez indiquer les matériaux recherchés.");
    assignDetail("deliveryLocation", 120, true, "Veuillez indiquer le lieu de livraison.");
    assignDetail("quantity", 160, false);
  } else if (mode === "cours-de-langues") {
    assignDetail("language", 60, true, "Veuillez choisir une langue.");
    assignDetail("level", 60, true, "Veuillez indiquer votre niveau actuel.");
    assignDetail("objective", 160, false);
  } else if (mode === "auto-ecole") {
    assignDetail("trainingType", 100, true, "Veuillez choisir une formule.");
    assignDetail("availability", 160, true, "Veuillez indiquer vos disponibilités.");
    assignDetail("experience", 100, false);
  } else if (mode === "placement") {
    assignDetail("profile", 60, true, "Veuillez préciser si vous êtes candidat ou entreprise.");
    assignDetail("sector", 100, true, "Veuillez indiquer le secteur d'activité.");
    assignDetail("position", 140, true, "Veuillez préciser le poste ou profil recherché.");
  } else if (mode === "immigration") {
    assignDetail("destination", 100, true, "Veuillez indiquer la destination envisagée.");
    assignDetail("visaType", 100, true, "Veuillez préciser le type de visa ou de séjour.");
    assignDetail("timeline", 100, false);
  } else if (mode === "plomberie-puits-amenagement") {
    assignDetail("workType", 100, true, "Veuillez choisir le type de travaux.");
    assignDetail("siteLocation", 120, true, "Veuillez indiquer le quartier ou la localisation du chantier.");
    assignDetail("siteStatus", 120, false);
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      error: "Merci de vérifier les champs signalés avant d'envoyer votre demande.",
      fieldErrors
    };
  }

  return {
    ok: true,
    data: {
      mode,
      modeLabel: FORM_MODE_LABELS[mode],
      name,
      phone,
      email,
      city,
      serviceSlugs,
      serviceTitles: serviceSlugs.map((slug) => serviceMap.get(slug) ?? slug),
      slot,
      note,
      details
    }
  };
}

/**
 * Formats a clean plain-text message suitable for WhatsApp and plain-text email.
 */
export function formatInquirySummary(inquiry: ValidatedInquiry): string {
  const detailLines = Object.entries(inquiry.details).map(
    ([key, value]) => `${DETAIL_LABELS[key] ?? key} : ${value}`
  );

  return [
    `Bonjour AZ Solution (${inquiry.modeLabel}),`,
    `Nom : ${inquiry.name}`,
    `Téléphone : ${inquiry.phone}`,
    inquiry.email ? `E-mail : ${inquiry.email}` : "",
    `Ville / Bureau : ${inquiry.city}`,
    `Service(s) souhaité(s) : ${inquiry.serviceTitles.join(", ")}`,
    inquiry.slot ? `Créneau souhaité : ${inquiry.slot}` : "",
    ...detailLines,
    inquiry.note ? `Message : ${inquiry.note}` : ""
  ]
    .filter(Boolean)
    .join("\n");
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Builds HTML email content for the commercial team and optional visitor acknowledgment.
 */
export function buildInquiryEmails(inquiry: ValidatedInquiry) {
  const summaryText = formatInquirySummary(inquiry);
  const rows: Array<[string, string]> = [
    ["Type de formulaire", inquiry.modeLabel],
    ["Nom complet", inquiry.name],
    ["Téléphone", inquiry.phone],
    ["E-mail", inquiry.email || "Non renseigné"],
    ["Ville / Bureau", inquiry.city],
    ["Service(s) souhaité(s)", inquiry.serviceTitles.join(", ")],
    ...(inquiry.slot ? ([["Créneau souhaité", inquiry.slot]] as Array<[string, string]>) : []),
    ...Object.entries(inquiry.details).map(
      ([key, value]): [string, string] => [DETAIL_LABELS[key] ?? key, value]
    ),
    ["Message", inquiry.note || "Aucun message complémentaire"]
  ];

  const htmlRows = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #eadfb8;font-weight:600;color:#0a1128;background:#fff9e0;width:210px;">${escapeHtml(label)}</td><td style="padding:8px 12px;border:1px solid #eadfb8;color:#111;">${escapeHtml(value).replaceAll("\n", "<br/>")}</td></tr>`
    )
    .join("");

  const commercialSubject = `[AZ Solution] ${inquiry.serviceTitles.join(", ")} — ${inquiry.name}`;
  const commercialHtml = `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:640px;margin:0 auto;color:#111;">
      <h2 style="color:#0a1128;margin-bottom:8px;">Nouvelle fiche d'évaluation client</h2>
      <p style="color:#46422f;margin-top:0;">Demande reçue depuis le site web AZ Solution.</p>
      <table style="width:100%;border-collapse:collapse;margin-top:16px;">
        <tbody>${htmlRows}</tbody>
      </table>
    </div>
  `;

  const ackSubject = "Accusé de réception — AZ Solution SARL";
  const ackText = [
    `Bonjour ${inquiry.name},`,
    "",
    `Nous avons bien reçu votre demande sur ${siteConfig.domain}.`,
    `Service(s) concerné(s) : ${inquiry.serviceTitles.join(", ")}`,
    inquiry.slot ? `Créneau souhaité : ${inquiry.slot}` : "",
    "",
    "Un conseiller AZ Solution vous recontactera sous peu.",
    "",
    "Cordialement,",
    "L'équipe AZ Solution SARL"
  ]
    .filter((line) => line !== undefined)
    .join("\n");

  const ackHtml = `
    <div style="font-family:Segoe UI,Arial,sans-serif;max-width:600px;margin:0 auto;color:#111;">
      <h2 style="color:#0a1128;">Merci ${escapeHtml(inquiry.name)}, votre demande a bien été enregistrée.</h2>
      <p style="color:#46422f;line-height:1.6;">
        Nous avons transmis votre fiche d&apos;évaluation à notre équipe commerciale pour le service :
        <strong>${escapeHtml(inquiry.serviceTitles.join(", "))}</strong>.
      </p>
      ${
        inquiry.slot
          ? `<p style="color:#46422f;">Créneau indiqué : <strong>${escapeHtml(inquiry.slot)}</strong>.</p>`
          : ""
      }
      <p style="color:#46422f;line-height:1.6;">
        Un conseiller vous contactera prochainement par téléphone ou WhatsApp.
      </p>
      <p style="color:#6b6650;font-size:13px;margin-top:24px;">AZ Solution SARL — Douala &amp; Yaoundé, Cameroun</p>
    </div>
  `;

  return {
    summaryText,
    commercialSubject,
    commercialHtml,
    ackSubject,
    ackText,
    ackHtml
  };
}
