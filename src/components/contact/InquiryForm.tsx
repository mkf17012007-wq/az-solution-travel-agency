"use client";

import type { FormEvent } from "react";
import { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig, whatsappHref } from "@/config/site";
import { services } from "@/content/home";
import { availabilitySlots, clientCities } from "@/content/pages";
import { trackGtmEvent } from "@/lib/consent";
import type { FormMode } from "@/lib/contactSchema";
import { MailIcon, WhatsAppIcon } from "@/components/icons";
import { isTurnstileEnabled, TurnstileWidget } from "./TurnstileWidget";

type WhatsappLinkTarget = {
  id: string;
  label: string;
  role: string;
  href: string;
};

type InquiryResponse = {
  ok: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  emailSent?: boolean;
  acknowledgmentSent?: boolean;
  summary?: string;
  whatsappLinks?: WhatsappLinkTarget[];
};

type InquiryFormProps = {
  mode?: FormMode;
  defaultServices?: string[];
  submitLabel?: string;
  onClose?: () => void;
};

export function InquiryForm({
  mode = "contact",
  defaultServices,
  submitLabel = "Envoyer ma demande",
  onClose
}: InquiryFormProps) {
  const pathname = usePathname();
  const initialServices =
    defaultServices ?? (mode !== "contact" ? [mode] : []);

  const [selectedServices, setSelectedServices] = useState<string[]>(initialServices);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);
  const [result, setResult] = useState<{
    emailSent: boolean;
    acknowledgmentSent: boolean;
    summary: string;
    whatsappLinks: WhatsappLinkTarget[];
  } | null>(null);
  const [fallbackTargets, setFallbackTargets] = useState<WhatsappLinkTarget[]>([]);

  const turnstileRequired = isTurnstileEnabled();

  const handleTokenChange = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const toggleService = (slug: string, checked: boolean) => {
    setSelectedServices((current) =>
      checked ? [...current, slug] : current.filter((item) => item !== slug)
    );
  };

  const resetFormState = () => {
    setResult(null);
    setError("");
    setFieldErrors({});
    setFallbackTargets([]);
    setSelectedServices(initialServices);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setFieldErrors({});
    setFallbackTargets([]);

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const city = String(formData.get("city") ?? "").trim();
    const slot = String(formData.get("slot") ?? "").trim();
    const note = String(formData.get("note") ?? "").trim();
    const website = String(formData.get("website") ?? "");

    const details: Record<string, string> = {};
    if (mode === "materiaux-de-construction") {
      details.projectType = String(formData.get("projectType") ?? "").trim();
      details.materialsNeeded = String(formData.get("materialsNeeded") ?? "").trim();
      details.deliveryLocation = String(formData.get("deliveryLocation") ?? "").trim();
      details.quantity = String(formData.get("quantity") ?? "").trim();
    } else if (mode === "cours-de-langues") {
      details.language = String(formData.get("language") ?? "").trim();
      details.level = String(formData.get("level") ?? "").trim();
      details.objective = String(formData.get("objective") ?? "").trim();
    } else if (mode === "auto-ecole") {
      details.trainingType = String(formData.get("trainingType") ?? "").trim();
      details.availability = String(formData.get("availability") ?? "").trim();
      details.experience = String(formData.get("experience") ?? "").trim();
    } else if (mode === "placement") {
      details.profile = String(formData.get("profile") ?? "").trim();
      details.sector = String(formData.get("sector") ?? "").trim();
      details.position = String(formData.get("position") ?? "").trim();
    } else if (mode === "immigration") {
      details.destination = String(formData.get("destination") ?? "").trim();
      details.visaType = String(formData.get("visaType") ?? "").trim();
      details.timeline = String(formData.get("timeline") ?? "").trim();
    } else if (mode === "plomberie-puits-amenagement") {
      details.workType = String(formData.get("workType") ?? "").trim();
      details.siteLocation = String(formData.get("siteLocation") ?? "").trim();
      details.siteStatus = String(formData.get("siteStatus") ?? "").trim();
    }

    if (turnstileRequired && !turnstileToken) {
      setError("Veuillez valider le contrôle anti-spam avant d'envoyer.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          name,
          phone,
          email,
          city,
          services: selectedServices,
          slot,
          note,
          details,
          website,
          turnstileToken
        })
      });

      const payload = (await response.json()) as InquiryResponse;

      if (!response.ok || !payload.ok) {
        setError(payload.error || "Une erreur est survenue lors de l'envoi.");
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        if (payload.whatsappLinks && payload.whatsappLinks.length > 0) {
          setFallbackTargets(payload.whatsappLinks);
        }
        return;
      }

      setResult({
        emailSent: Boolean(payload.emailSent),
        acknowledgmentSent: Boolean(payload.acknowledgmentSent),
        summary: payload.summary || "",
        whatsappLinks: payload.whatsappLinks || []
      });

      if (turnstileRequired) {
        setTurnstileReset((count) => count + 1);
      }

      trackGtmEvent({
        event: "formulaire_envoye",
        page: pathname || "/",
        mode,
        services: selectedServices
      });
    } catch {
      setError(
        "Impossible de joindre le serveur pour le moment. Vous pouvez nous contacter directement sur WhatsApp."
      );
      setFallbackTargets(
        siteConfig.whatsappContacts.map((contact) => ({
          id: contact.id,
          label: contact.label,
          role: contact.role,
          href: whatsappHref(undefined, contact.number)
        }))
      );
    } finally {
      setSubmitting(false);
      if (turnstileRequired) {
        setTurnstileReset((count) => count + 1);
      }
    }
  };

  if (result) {
    return (
      <div className="contact-dialog__success" role="status">
        <p className="contact-dialog__thanks">
          Votre fiche d&apos;évaluation est prête et enregistrée.
        </p>
        <p>
          {result.emailSent
            ? result.acknowledgmentSent
              ? "Elle a été transmise par e-mail à notre équipe et un accusé de réception vient de vous être envoyé."
              : "Elle a été transmise par e-mail à notre équipe commerciale."
            : "Cliquez sur le bouton WhatsApp ci-dessous pour envoyer directement votre fiche préremplie au Chef du service commercial."}
        </p>

        {result.summary && (
          <pre className="inquiry-summary" aria-label="Récapitulatif de votre demande">
            {result.summary}
          </pre>
        )}

        <div className="whatsapp-targets">
          {result.whatsappLinks.map((target) => (
            <a
              key={target.id}
              className="btn btn--whatsapp btn--lg"
              href={target.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={18} />
              Envoyer sur WhatsApp — {target.label}
            </a>
          ))}
        </div>

        <div className="contact-dialog__actions">
          <a
            className="btn btn--ghost"
            href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
              "Demande de contact AZ Solution"
            )}&body=${encodeURIComponent(result.summary)}`}
          >
            <MailIcon size={18} />
            Envoyer aussi par e-mail
          </a>
          <button className="btn btn--ghost" type="button" onClick={resetFormState}>
            Nouvelle demande
          </button>
          {onClose && (
            <button className="btn btn--ghost" type="button" onClick={onClose}>
              Fermer
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      {/* Honeypot anti-bot invisible aux visiteurs */}
      <div className="sr-honeypot" aria-hidden="true">
        <label>
          Site web
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="contact-form__row">
        <label>
          Nom complet <span aria-hidden="true">*</span>
          <input name="name" type="text" autoComplete="name" required />
          {fieldErrors.name && (
            <span className="contact-form__field-error">{fieldErrors.name}</span>
          )}
        </label>
        <label>
          Téléphone / WhatsApp <span aria-hidden="true">*</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+237 6 ..."
            required
          />
          {fieldErrors.phone && (
            <span className="contact-form__field-error">{fieldErrors.phone}</span>
          )}
        </label>
      </div>

      <div className="contact-form__row">
        <label>
          E-mail <span className="contact-form__hint">(pour accusé de réception)</span>
          <input name="email" type="email" autoComplete="email" />
          {fieldErrors.email && (
            <span className="contact-form__field-error">{fieldErrors.email}</span>
          )}
        </label>
        <label>
          Où vous trouvez-vous ? <span aria-hidden="true">*</span>
          <select name="city" defaultValue="" required>
            <option value="" disabled>
              Choisir votre ville (bureau de suivi)
            </option>
            {clientCities.map((city) => (
              <option value={city} key={city}>
                {city}
              </option>
            ))}
          </select>
          {fieldErrors.city && (
            <span className="contact-form__field-error">{fieldErrors.city}</span>
          )}
        </label>
      </div>

      {mode === "contact" && (
        <fieldset className="contact-form__services">
          <legend>
            Services qui vous intéressent <span aria-hidden="true">*</span>
          </legend>
          <div className="contact-form__options">
            {services.map((service) => (
              <label className="contact-form__option" key={service.slug}>
                <input
                  type="checkbox"
                  name="services"
                  value={service.slug}
                  checked={selectedServices.includes(service.slug)}
                  onChange={(event) => toggleService(service.slug, event.target.checked)}
                />
                <span>{service.title}</span>
              </label>
            ))}
          </div>
          {fieldErrors.services && (
            <span className="contact-form__field-error">{fieldErrors.services}</span>
          )}
        </fieldset>
      )}

      {mode === "materiaux-de-construction" && (
        <>
          <div className="contact-form__row">
            <label>
              Type de projet <span aria-hidden="true">*</span>
              <select name="projectType" defaultValue="" required>
                <option value="" disabled>
                  Choisir le type de projet
                </option>
                <option value="Construction neuve">Construction neuve</option>
                <option value="Rénovation">Rénovation</option>
                <option value="Extension">Extension</option>
                <option value="Aménagement de chantier">Aménagement de chantier</option>
                <option value="Autre projet">Autre projet</option>
              </select>
              {fieldErrors.projectType && (
                <span className="contact-form__field-error">{fieldErrors.projectType}</span>
              )}
            </label>
            <label>
              Lieu de livraison <span aria-hidden="true">*</span>
              <input
                name="deliveryLocation"
                type="text"
                placeholder="Ex. : Bonamoussadi, Douala"
                required
              />
              {fieldErrors.deliveryLocation && (
                <span className="contact-form__field-error">
                  {fieldErrors.deliveryLocation}
                </span>
              )}
            </label>
          </div>
          <label>
            Matériaux recherchés <span aria-hidden="true">*</span>
            <textarea
              name="materialsNeeded"
              rows={3}
              placeholder="Ex. : ciment, fer à béton, sable, gravier, tôles..."
              required
            />
            {fieldErrors.materialsNeeded && (
              <span className="contact-form__field-error">
                {fieldErrors.materialsNeeded}
              </span>
            )}
          </label>
          <label>
            Quantités estimées
            <input
              name="quantity"
              type="text"
              placeholder="Ex. : 50 sacs de ciment, 2 tonnes de fer..."
            />
          </label>
        </>
      )}

      {mode === "cours-de-langues" && (
        <div className="contact-form__row">
          <label>
            Langue souhaitée <span aria-hidden="true">*</span>
            <select name="language" defaultValue="" required>
              <option value="" disabled>
                Choisir une langue
              </option>
              <option value="Français">Français</option>
              <option value="Anglais">Anglais</option>
              <option value="Allemand">Allemand</option>
              <option value="Italien">Italien</option>
            </select>
            {fieldErrors.language && (
              <span className="contact-form__field-error">{fieldErrors.language}</span>
            )}
          </label>
          <label>
            Niveau actuel <span aria-hidden="true">*</span>
            <select name="level" defaultValue="" required>
              <option value="" disabled>
                Choisir un niveau
              </option>
              <option value="Débutant">Débutant</option>
              <option value="Intermédiaire">Intermédiaire</option>
              <option value="Avancé">Avancé</option>
              <option value="À évaluer">À évaluer ensemble</option>
            </select>
            {fieldErrors.level && (
              <span className="contact-form__field-error">{fieldErrors.level}</span>
            )}
          </label>
        </div>
      )}

      {mode === "cours-de-langues" && (
        <label>
          Objectif de la formation
          <input
            name="objective"
            type="text"
            placeholder="Ex. : préparation d'un test, études à l'étranger, emploi..."
          />
        </label>
      )}

      {mode === "auto-ecole" && (
        <>
          <div className="contact-form__row">
            <label>
              Formule souhaitée <span aria-hidden="true">*</span>
              <select name="trainingType" defaultValue="" required>
                <option value="" disabled>
                  Choisir une formule
                </option>
                <option value="Permis B">Permis B</option>
                <option value="Code de la route">Code de la route</option>
                <option value="Perfectionnement">Perfectionnement</option>
                <option value="Stage de conduite">Stage de conduite</option>
                <option value="À définir ensemble">À définir ensemble</option>
              </select>
              {fieldErrors.trainingType && (
                <span className="contact-form__field-error">{fieldErrors.trainingType}</span>
              )}
            </label>
            <label>
              Disponibilités <span aria-hidden="true">*</span>
              <select name="availability" defaultValue="" required>
                <option value="" disabled>
                  Choisir vos disponibilités
                </option>
                <option value="Matin">Matin</option>
                <option value="Après-midi">Après-midi</option>
                <option value="Soir">Soir</option>
                <option value="Week-end">Week-end</option>
                <option value="À convenir">À convenir</option>
              </select>
              {fieldErrors.availability && (
                <span className="contact-form__field-error">{fieldErrors.availability}</span>
              )}
            </label>
          </div>
          <label>
            Expérience de conduite
            <select name="experience" defaultValue="">
              <option value="">Préciser si applicable</option>
              <option value="Débutant">Débutant</option>
              <option value="Quelques heures de conduite">Quelques heures de conduite</option>
              <option value="Permis à repasser">Permis à repasser</option>
            </select>
          </label>
        </>
      )}

      {mode === "placement" && (
        <>
          <div className="contact-form__row">
            <label>
              Vous êtes <span aria-hidden="true">*</span>
              <select name="profile" defaultValue="" required>
                <option value="" disabled>
                  Choisir votre profil
                </option>
                <option value="Candidat en recherche d'emploi">
                  Candidat en recherche d&apos;emploi
                </option>
                <option value="Entreprise qui recrute">Entreprise qui recrute</option>
              </select>
              {fieldErrors.profile && (
                <span className="contact-form__field-error">{fieldErrors.profile}</span>
              )}
            </label>
            <label>
              Secteur d&apos;activité <span aria-hidden="true">*</span>
              <select name="sector" defaultValue="" required>
                <option value="" disabled>
                  Choisir un secteur
                </option>
                <option value="Commerce & vente">Commerce &amp; vente</option>
                <option value="Administration & services">Administration &amp; services</option>
                <option value="Bâtiment & aménagement">Bâtiment &amp; aménagement</option>
                <option value="Restauration & hôtellerie">Restauration &amp; hôtellerie</option>
                <option value="Autre secteur">Autre secteur</option>
              </select>
              {fieldErrors.sector && (
                <span className="contact-form__field-error">{fieldErrors.sector}</span>
              )}
            </label>
          </div>
          <label>
            Poste ou profil concerné <span aria-hidden="true">*</span>
            <input
              name="position"
              type="text"
              placeholder="Ex. : assistant administratif, technicien, commercial..."
              required
            />
            {fieldErrors.position && (
              <span className="contact-form__field-error">{fieldErrors.position}</span>
            )}
          </label>
        </>
      )}

      {mode === "immigration" && (
        <>
          <div className="contact-form__row">
            <label>
              Destination envisagée <span aria-hidden="true">*</span>
              <input
                name="destination"
                type="text"
                placeholder="Ex. : Canada, France, Allemagne, Dubaï..."
                required
              />
              {fieldErrors.destination && (
                <span className="contact-form__field-error">{fieldErrors.destination}</span>
              )}
            </label>
            <label>
              Type de visa / séjour <span aria-hidden="true">*</span>
              <select name="visaType" defaultValue="" required>
                <option value="" disabled>
                  Choisir le type de demande
                </option>
                <option value="Visa études">Visa études</option>
                <option value="Visa travail">Visa travail</option>
                <option value="Visiteur / court séjour">Visiteur / court séjour</option>
                <option value="Résidence permanente">Résidence permanente</option>
                <option value="Regroupement familial">Regroupement familial</option>
                <option value="Autre demande">Autre demande</option>
              </select>
              {fieldErrors.visaType && (
                <span className="contact-form__field-error">{fieldErrors.visaType}</span>
              )}
            </label>
          </div>
          <label>
            Calendrier prévu
            <select name="timeline" defaultValue="">
              <option value="">Préciser si applicable</option>
              <option value="Dès que possible">Dès que possible</option>
              <option value="Dans 1 à 3 mois">Dans 1 à 3 mois</option>
              <option value="Dans 3 à 6 mois">Dans 3 à 6 mois</option>
              <option value="Dans plus de 6 mois">Dans plus de 6 mois</option>
              <option value="À définir">À définir</option>
            </select>
          </label>
        </>
      )}

      {mode === "plomberie-puits-amenagement" && (
        <>
          <div className="contact-form__row">
            <label>
              Type de travaux <span aria-hidden="true">*</span>
              <select name="workType" defaultValue="" required>
                <option value="" disabled>
                  Choisir une prestation
                </option>
                <option value="Plomberie (fourniture et pose)">
                  Plomberie (fourniture et pose)
                </option>
                <option value="Forage et réalisation de puits">
                  Forage et réalisation de puits
                </option>
                <option value="Aménagement de terrain">Aménagement de terrain</option>
                <option value="Maçonnerie et finition">Maçonnerie et finition</option>
                <option value="Entretien et remise en état">
                  Entretien et remise en état
                </option>
              </select>
              {fieldErrors.workType && (
                <span className="contact-form__field-error">{fieldErrors.workType}</span>
              )}
            </label>
            <label>
              Quartier / localisation du chantier <span aria-hidden="true">*</span>
              <input
                name="siteLocation"
                type="text"
                placeholder="Ex. : Bonamoussadi, Bastos..."
                required
              />
              {fieldErrors.siteLocation && (
                <span className="contact-form__field-error">{fieldErrors.siteLocation}</span>
              )}
            </label>
          </div>
          <label>
            Situation du terrain
            <select name="siteStatus" defaultValue="">
              <option value="">Préciser si applicable</option>
              <option value="Terrain accessible pour visite">
                Terrain accessible pour visite technique
              </option>
              <option value="Travaux urgents">Travaux à démarrer rapidement</option>
              <option value="Étude et devis comparatif">
                Demande d&apos;étude et de devis préalable
              </option>
            </select>
          </label>
        </>
      )}

      <label>
        Créneau horaire pour échanger avec un agent{" "}
        {mode === "contact" && <span aria-hidden="true">*</span>}
        <select name="slot" defaultValue="" required={mode === "contact"}>
          <option value="" disabled={mode === "contact"}>
            {mode === "contact" ? "Choisir un créneau" : "Créneau souhaité (optionnel)"}
          </option>
          {availabilitySlots.map((slot) => (
            <option value={slot} key={slot}>
              {slot}
            </option>
          ))}
        </select>
        {fieldErrors.slot && (
          <span className="contact-form__field-error">{fieldErrors.slot}</span>
        )}
      </label>

      <label>
        Votre message
        <textarea
          name="note"
          rows={4}
          placeholder="Présentez brièvement votre besoin ou vos questions."
        />
      </label>

      <TurnstileWidget
        action={mode}
        resetTrigger={turnstileReset}
        onTokenChange={handleTokenChange}
      />

      {error && (
        <div className="contact-form__error-box" role="alert">
          <p className="contact-form__error">{error}</p>
          {fallbackTargets.length > 0 && (
            <div className="whatsapp-targets">
              {fallbackTargets.map((target) => (
                <a
                  key={target.id}
                  className="btn btn--whatsapp btn--sm"
                  href={target.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={16} />
                  WhatsApp — {target.label}
                </a>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="contact-dialog__actions">
        <button className="btn btn--primary" type="submit" disabled={submitting}>
          {submitting ? "Validation en cours..." : submitLabel}
        </button>
        {onClose && (
          <button className="btn btn--ghost" type="button" onClick={onClose}>
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}
