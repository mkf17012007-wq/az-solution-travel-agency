import { beforeEach, describe, expect, it, vi } from "vitest";
import { emptyStore, type AnalyticsStoreData } from "@/lib/store/types";
import { services } from "@/content/home";
import {
  addStreamingVideo,
  deleteStreamingVideo,
  getAdminDashboardData,
  getStreamingVideos,
  recordInquiryEvent,
  recordPageView,
  recordWhatsappClick
} from "@/lib/analyticsStore";

const holder = vi.hoisted(() => ({ data: null as unknown, failRead: false }));

vi.mock("./store", () => ({
  analyticsStoreDriver: {
    withTransaction: async (work: (data: unknown) => unknown) =>
      work(holder.data),
    withRead: async (work: (data: unknown) => unknown) => {
      if (holder.failRead) throw new Error("stockage indisponible");
      return work(holder.data);
    }
  }
}));

let store: AnalyticsStoreData;

const primarySlug = services[0].slug;

const validVideo = {
  name: "Client satisfait",
  serviceSlug: primarySlug,
  quote: "",
  videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
};

beforeEach(() => {
  store = emptyStore();
  holder.data = store;
  holder.failRead = false;
});

describe("recordPageView", () => {
  it("ignore les vues admin et API", async () => {
    await recordPageView("/admin", "s1");
    await recordPageView("/api/contact", "s1");
    expect(store.pageViews.total).toBe(0);
  });

  it("normalise le chemin et déduplique la session", async () => {
    await recordPageView("/contact?utm_source=x", "sess-1");
    await recordPageView("/contact", "sess-1");
    expect(store.pageViews.total).toBe(2);
    expect(store.pageViews.byPath["/contact"]).toBe(2);
    expect(store.pageViews.uniqueSessions).toEqual(["sess-1"]);
  });

  it("plafonne le nombre de sessions uniques à 2000", async () => {
    store.pageViews.uniqueSessions = Array.from(
      { length: 2000 },
      (_, index) => `s${index}`
    );
    await recordPageView("/", "s-new");
    expect(store.pageViews.uniqueSessions).toHaveLength(2000);
    expect(store.pageViews.uniqueSessions.at(-1)).toBe("s-new");
  });
});

describe("recordWhatsappClick", () => {
  it("enregistre un clic par page et par jour", async () => {
    await recordWhatsappClick("/services/auto-ecole?ref=1");
    await recordWhatsappClick("/services/auto-ecole");
    const day = new Date().toISOString().slice(0, 10);
    expect(store.whatsappClicks.total).toBe(2);
    expect(store.whatsappClicks.byPath["/services/auto-ecole"]).toBe(2);
    expect(store.whatsappClicks.byDay[day]).toBe(2);
  });
});

describe("recordInquiryEvent", () => {
  it("agrège services, villes et demandes", async () => {
    await recordInquiryEvent({
      mode: "contact",
      name: "Awa",
      phone: "690000000",
      city: "Douala",
      serviceSlugs: [primarySlug],
      slot: "Matin"
    });

    expect(store.serviceCounts[primarySlug]).toBe(1);
    expect(store.cityCounts["Douala"]).toBe(1);
    expect(store.inquiries[0]).toMatchObject({ name: "Awa", mode: "contact" });
  });

  it("plafonne l'historique des demandes à 300", async () => {
    store.inquiries = Array.from({ length: 300 }, (_, index) => ({
      id: `id-${index}`,
      createdAt: "2025-01-01T00:00:00.000Z",
      mode: "contact",
      name: `N${index}`,
      phone: "690000000",
      city: "Douala",
      services: [],
      slot: ""
    }));

    await recordInquiryEvent({
      mode: "contact",
      name: "Nouveau",
      phone: "690000000",
      city: "Douala",
      serviceSlugs: [],
      slot: ""
    });

    expect(store.inquiries).toHaveLength(300);
    expect(store.inquiries[0].name).toBe("Nouveau");
  });
});

describe("videos streaming", () => {
  it("ajoute une vidéo valide et la liste", async () => {
    const result = await addStreamingVideo({ ...validVideo });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.item.platform).toBe("YouTube");
      expect(result.item.quote.length).toBeGreaterThan(0);
    }
    expect(await getStreamingVideos()).toHaveLength(1);
  });

  it("rejette un nom trop court", async () => {
    const result = await addStreamingVideo({ ...validVideo, name: "a" });
    expect(result.ok).toBe(false);
  });

  it("rejette un service inconnu", async () => {
    const result = await addStreamingVideo({
      ...validVideo,
      serviceSlug: "inconnu"
    });
    expect(result.ok).toBe(false);
  });

  it("rejette un lien vidéo non reconnu", async () => {
    const result = await addStreamingVideo({
      ...validVideo,
      videoUrl: "https://example.com/page"
    });
    expect(result.ok).toBe(false);
  });

  it("supprime une vidéo existante puis renvoie false sinon", async () => {
    const result = await addStreamingVideo({ ...validVideo });
    if (!result.ok) throw new Error("Ajout attendu");

    expect(await deleteStreamingVideo(result.item.id)).toBe(true);
    expect(await deleteStreamingVideo("absent")).toBe(false);
    expect(await getStreamingVideos()).toHaveLength(0);
  });

  it("renvoie une liste vide si le stockage est indisponible", async () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      holder.failRead = true;
      await expect(getStreamingVideos()).resolves.toEqual([]);
    } finally {
      warn.mockRestore();
    }
  });
});

describe("getAdminDashboardData", () => {
  it("agrège les totaux, remappe les anciens slugs et les orphelins", async () => {
    store.pageViews.total = 10;
    store.pageViews.byPath["/"] = 7;
    store.pageViews.uniqueSessions = ["a", "b"];
    store.serviceCounts["plomberie"] = 2;
    store.serviceCounts["immobilier"] = 1;
    store.cityCounts["Douala"] = 3;
    store.inquiries = [
      {
        id: "1",
        createdAt: "2025-01-01T00:00:00.000Z",
        mode: "contact",
        name: "A",
        phone: "690000000",
        city: "Douala",
        services: ["plomberie"],
        slot: ""
      }
    ];

    const data = await getAdminDashboardData();

    const legacy = data.rankedServices.find(
      (service) => service.slug === "plomberie-puits-amenagement"
    );
    const orphan = data.rankedServices.find(
      (service) => service.slug === "immobilier"
    );

    expect(legacy?.count).toBe(2);
    expect(orphan?.title).toContain("Immobilier");
    expect(data.totalServiceRequests).toBe(3);
    expect(data.totals).toEqual({
      pageViews: 10,
      uniqueVisitors: 2,
      whatsappClicks: 0,
      inquiries: 1
    });
    expect(data.mostRequestedService?.slug).toBe(
      "plomberie-puits-amenagement"
    );
    expect(data.rankedCities[0]).toEqual({ city: "Douala", count: 3 });
    expect(data.topPages[0]).toEqual({ path: "/", views: 7 });
    expect(data.last7Days).toHaveLength(7);
    expect(data.recentInquiries[0].serviceTitles[0]).toBe(
      services.find((service) => service.slug === "plomberie-puits-amenagement")
        ?.title
    );
  });
});
