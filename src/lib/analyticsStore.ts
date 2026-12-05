import { services } from "@/content/home";
import { analyticsStoreDriver } from "./store";
import type { AnalyticsStoreData, StreamingVideoItem } from "./store/types";
import { parseVideoEmbed } from "./videoEmbed";

export type { InquiryLogItem, StreamingVideoItem } from "./store/types";

function todayKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

const LEGACY_SERVICE_SLUGS: Record<string, string> = {
  plomberie: "plomberie-puits-amenagement",
  "puits-et-amenagement": "plomberie-puits-amenagement"
};

const LEGACY_ORPHAN_LABELS: Record<string, string> = {
  immobilier: "Immobilier (ancien service)"
};

function countServiceRequests(
  serviceCounts: Record<string, number>,
  slug: string
): number {
  const direct = serviceCounts[slug] ?? 0;
  const legacy = Object.entries(LEGACY_SERVICE_SLUGS).reduce(
    (total, [oldSlug, targetSlug]) =>
      targetSlug === slug ? total + (serviceCounts[oldSlug] ?? 0) : total,
    0
  );
  return direct + legacy;
}

export async function recordPageView(
  rawPath: string,
  sessionId?: string
): Promise<void> {
  const cleanPath = (rawPath || "/").split("?")[0].slice(0, 120) || "/";
  if (cleanPath.startsWith("/admin") || cleanPath.startsWith("/api")) {
    return;
  }

  const day = todayKey();
  const cleanSession = sessionId?.trim().slice(0, 64);

  await analyticsStoreDriver.withTransaction((store) => {
    store.pageViews.total += 1;
    store.pageViews.byPath[cleanPath] =
      (store.pageViews.byPath[cleanPath] ?? 0) + 1;
    store.pageViews.byDay[day] = (store.pageViews.byDay[day] ?? 0) + 1;

    if (cleanSession && !store.pageViews.uniqueSessions.includes(cleanSession)) {
      store.pageViews.uniqueSessions.push(cleanSession);
      if (store.pageViews.uniqueSessions.length > 2000) {
        store.pageViews.uniqueSessions = store.pageViews.uniqueSessions.slice(-2000);
      }
    }
  });
}

export async function recordWhatsappClick(rawPath: string): Promise<void> {
  const cleanPath = (rawPath || "/").split("?")[0].slice(0, 120) || "/";
  const day = todayKey();

  await analyticsStoreDriver.withTransaction((store) => {
    store.whatsappClicks.total += 1;
    store.whatsappClicks.byPath[cleanPath] =
      (store.whatsappClicks.byPath[cleanPath] ?? 0) + 1;
    store.whatsappClicks.byDay[day] =
      (store.whatsappClicks.byDay[day] ?? 0) + 1;
  });
}

export async function recordInquiryEvent(item: {
  mode: string;
  name: string;
  phone: string;
  city: string;
  serviceSlugs: string[];
  slot: string;
}): Promise<void> {
  await analyticsStoreDriver.withTransaction((store) => {
    for (const slug of item.serviceSlugs) {
      store.serviceCounts[slug] = (store.serviceCounts[slug] ?? 0) + 1;
    }
    if (item.city) {
      store.cityCounts[item.city] = (store.cityCounts[item.city] ?? 0) + 1;
    }

    store.inquiries.unshift({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      mode: item.mode,
      name: item.name,
      phone: item.phone,
      city: item.city,
      services: item.serviceSlugs,
      slot: item.slot
    });

    if (store.inquiries.length > 300) {
      store.inquiries = store.inquiries.slice(0, 300);
    }
  });
}

export async function getStreamingVideos(): Promise<StreamingVideoItem[]> {
  try {
    return await analyticsStoreDriver.withRead((store) => store.streamingVideos);
  } catch (error) {
    console.warn(
      "[AZ Solution] Vidéos streaming indisponibles, affichage des témoignages statiques :",
      error
    );
    return [];
  }
}

export async function addStreamingVideo(input: {
  name: string;
  serviceSlug: string;
  quote: string;
  videoUrl: string;
}): Promise<{ ok: true; item: StreamingVideoItem } | { ok: false; error: string }> {
  const name = input.name.trim().slice(0, 100);
  const quote = input.quote.trim().slice(0, 500);
  const serviceObj = services.find((item) => item.slug === input.serviceSlug);
  const parsedEmbed = parseVideoEmbed(input.videoUrl);

  if (name.length < 2) {
    return { ok: false, error: "Indiquez le nom du client ou le titre de la vidéo." };
  }
  if (!serviceObj) {
    return { ok: false, error: "Choisissez un service valide." };
  }
  if (!parsedEmbed) {
    return {
      ok: false,
      error:
        "Lien vidéo non reconnu. Utilisez un lien YouTube, Facebook, Instagram, TikTok, Vimeo ou un lien .mp4."
    };
  }

  return analyticsStoreDriver.withTransaction((store) => {
    const item = {
      id: `vid-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name,
      service: serviceObj.title,
      serviceSlug: serviceObj.slug,
      quote:
        quote ||
        `Retour d'expérience en vidéo concernant le service ${serviceObj.title}.`,
      videoUrl: parsedEmbed.originalUrl,
      platform: parsedEmbed.platform,
      createdAt: new Date().toISOString()
    };

    store.streamingVideos.unshift(item);
    return { ok: true as const, item };
  });
}

export async function deleteStreamingVideo(id: string): Promise<boolean> {
  return analyticsStoreDriver.withTransaction((store) => {
    const initialLength = store.streamingVideos.length;
    store.streamingVideos = store.streamingVideos.filter(
      (item) => item.id !== id
    );
    return store.streamingVideos.length !== initialLength;
  });
}

export async function getAdminDashboardData() {
  return analyticsStoreDriver.withRead((store: AnalyticsStoreData) => {
    const serviceTitleMap = new Map(services.map((s) => [s.slug, s.title]));
    for (const [oldSlug, targetSlug] of Object.entries(LEGACY_SERVICE_SLUGS)) {
      const targetTitle = serviceTitleMap.get(targetSlug);
      if (targetTitle) serviceTitleMap.set(oldSlug, targetTitle);
    }
    for (const [slug, label] of Object.entries(LEGACY_ORPHAN_LABELS)) {
      serviceTitleMap.set(slug, label);
    }

    const knownSlugs = new Set(services.map((service) => service.slug));
    const remappedSlugs = new Set(Object.keys(LEGACY_SERVICE_SLUGS));

    const orphanServices = Object.entries(store.serviceCounts)
      .filter(
        ([slug, count]) =>
          count > 0 && !knownSlugs.has(slug) && !remappedSlugs.has(slug)
      )
      .map(([slug, count]) => ({
        slug,
        title: LEGACY_ORPHAN_LABELS[slug] ?? `${slug} (ancien service)`,
        count
      }));

    const rankedServices = [
      ...services.map((service) => ({
        slug: service.slug,
        title: service.title,
        count: countServiceRequests(store.serviceCounts, service.slug)
      })),
      ...orphanServices
    ].sort((a, b) => b.count - a.count);

    const totalServiceRequests = rankedServices.reduce(
      (acc, s) => acc + s.count,
      0
    );

    const rankedCities = Object.entries(store.cityCounts)
      .map(([city, count]) => ({ city, count }))
      .sort((a, b) => b.count - a.count);

    const topPages = Object.entries(store.pageViews.byPath)
      .map(([pagePath, views]) => ({ path: pagePath, views }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 8);

    const last7Days: Array<{ date: string; views: number; whatsapp: number }> =
      [];
    for (let i = 6; i >= 0; i -= 1) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = todayKey(d);
      last7Days.push({
        date: key,
        views: store.pageViews.byDay[key] ?? 0,
        whatsapp: store.whatsappClicks.byDay[key] ?? 0
      });
    }

    return {
      totals: {
        pageViews: store.pageViews.total,
        uniqueVisitors: store.pageViews.uniqueSessions.length,
        whatsappClicks: store.whatsappClicks.total,
        inquiries: store.inquiries.length
      },
      mostRequestedService: totalServiceRequests > 0 ? rankedServices[0] : null,
      rankedServices,
      totalServiceRequests,
      rankedCities,
      topPages,
      last7Days,
      recentInquiries: store.inquiries.slice(0, 20).map((item) => ({
        ...item,
        serviceTitles: item.services.map(
          (slug) => serviceTitleMap.get(slug) ?? slug
        )
      })),
      streamingVideos: store.streamingVideos
    };
  });
}
