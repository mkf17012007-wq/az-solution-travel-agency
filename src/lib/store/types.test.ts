import { describe, expect, it } from "vitest";
import { emptyStore, normalizeStore } from "@/lib/store/types";

describe("emptyStore", () => {
  it("retourne une structure vide complète", () => {
    const store = emptyStore();
    expect(store.pageViews.total).toBe(0);
    expect(store.pageViews.uniqueSessions).toEqual([]);
    expect(store.whatsappClicks.total).toBe(0);
    expect(store.inquiries).toEqual([]);
    expect(store.streamingVideos).toEqual([]);
    expect(store.serviceCounts).toEqual({});
  });

  it("retourne une nouvelle instance à chaque appel", () => {
    expect(emptyStore()).not.toBe(emptyStore());
  });
});

describe("normalizeStore", () => {
  it("complète les champs manquants", () => {
    const store = normalizeStore({ pageViews: { total: 5 } });
    expect(store.pageViews.total).toBe(5);
    expect(store.pageViews.byPath).toEqual({});
    expect(store.inquiries).toEqual([]);
  });

  it("accepte null et undefined", () => {
    expect(normalizeStore(null).pageViews.total).toBe(0);
    expect(normalizeStore(undefined).whatsappClicks.total).toBe(0);
  });

  it("conserve les valeurs valides fournies", () => {
    const store = normalizeStore({
      serviceCounts: { "materiaux-de-construction": 2 },
      inquiries: [{ id: "1" }]
    });
    expect(store.serviceCounts).toEqual({ "materiaux-de-construction": 2 });
    expect(store.inquiries).toHaveLength(1);
  });

  it("remplace les tableaux invalides par des tableaux vides", () => {
    const store = normalizeStore({ inquiries: "nope", streamingVideos: 3 });
    expect(store.inquiries).toEqual([]);
    expect(store.streamingVideos).toEqual([]);
  });
});
