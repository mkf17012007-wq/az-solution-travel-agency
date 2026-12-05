import { describe, expect, it } from "vitest";
import { services } from "@/content/home";
import { availabilitySlots, clientCities } from "@/content/pages";
import { formatInquirySummary, validateInquiry } from "@/lib/contactSchema";

const validContact = {
  mode: "contact",
  name: "Jean Test",
  phone: "+237 6 51 00 00 00",
  city: clientCities[0],
  services: [services[0].slug],
  slot: availabilitySlots[0]
};

describe("validateInquiry — mode contact", () => {
  it("accepte une demande valide", () => {
    expect(validateInquiry(validContact).ok).toBe(true);
  });

  it("refuse un nom trop court", () => {
    const result = validateInquiry({ ...validContact, name: "J" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.fieldErrors.name).toBeTruthy();
  });

  it("refuse un téléphone invalide", () => {
    const result = validateInquiry({ ...validContact, phone: "abc" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.fieldErrors.phone).toBeTruthy();
  });

  it("refuse une ville hors zone de suivi", () => {
    const result = validateInquiry({ ...validContact, city: "Paris" });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.fieldErrors.city).toBeTruthy();
  });

  it("refuse une demande sans service", () => {
    const result = validateInquiry({ ...validContact, services: [] });
    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.fieldErrors.services).toBeTruthy();
  });

  it("refuse un payload non-objet", () => {
    expect(validateInquiry(null).ok).toBe(false);
  });
});

describe("validateInquiry — formulaire dédié", () => {
  it("ajoute automatiquement le service du mode dédié", () => {
    const result = validateInquiry({
      mode: "cours-de-langues",
      name: "Amina Test",
      phone: "+237 6 51 11 22 33",
      city: clientCities[0],
      details: { language: "Anglais", level: "Débutant" }
    });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.serviceSlugs).toContain("cours-de-langues");
      expect(result.data.details.language).toBe("Anglais");
    }
  });

  it("signale les champs obligatoires manquants du mode dédié", () => {
    const result = validateInquiry({
      mode: "immigration",
      name: "Amina Test",
      phone: "+237 6 51 11 22 33",
      city: clientCities[0]
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.fieldErrors.destination).toBeTruthy();
      expect(result.fieldErrors.visaType).toBeTruthy();
    }
  });
});

describe("formatInquirySummary", () => {
  it("produit un résumé contenant les informations clés", () => {
    const result = validateInquiry(validContact);
    expect(result.ok).toBe(true);
    if (result.ok) {
      const summary = formatInquirySummary(result.data);
      expect(summary).toContain("Jean Test");
      expect(summary).toContain("+237 6 51 00 00 00");
      expect(summary).toContain(result.data.serviceTitles[0]);
    }
  });
});
