import { promises as fs } from "node:fs";
import path from "node:path";
import { services } from "@/content/home";
import { parseVideoEmbed } from "./videoEmbed";

export type InquiryLogItem = {
  id: string;
  createdAt: string;
  mode: string;
  name: string;
  phone: string;
  city: string;
  services: string[];
  slot: string;
};

export type StreamingVideoItem = {
  id: string;
  name: string;
  service: string;
  serviceSlug: string;
  quote: string;
  videoUrl: string;
  platform: string;
  createdAt: string;
};

type AnalyticsStoreData = {
  pageViews: {
    total: number;
    byPath: Record<string, number>;
    byDay: Record<string, number>;
    uniqueSessions: string[];
  };
  whatsappClicks: {
    total: number;
    byPath: Record<string, number>;
    byDay: Record<string, number>;
  };
  serviceCounts: Record<string, number>;
  cityCounts: Record<string, number>;
  inquiries: InquiryLogItem[];
  streamingVideos: StreamingVideoItem[];
};

const STORE_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(STORE_DIR, "az-store.json");

const emptyStore = (): AnalyticsStoreData => ({
  pageViews: { total: 0, byPath: {}, byDay: {}, uniqueSessions: [] },
  whatsappClicks: { total: 0, byPath: {}, byDay: {} },
  serviceCounts: {},
  cityCounts: {},
  inquiries: [],
  streamingVideos: []
});

let memoryFallback: AnalyticsStoreData | null = null;

function todayKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

async function readStore(): Promise<AnalyticsStoreData> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<AnalyticsStoreData>;
    const base = emptyStore();
    return {
      pageViews: {
        total: parsed.pageViews?.total ?? 0,
        byPath: parsed.pageViews?.byPath ?? {},
        byDay: parsed.pageViews?.byDay ?? {},
        uniqueSessions: Array.isArray(parsed.pageViews?.uniqueSessions)
          ? parsed.pageViews.uniqueSessions
          : []
      },
      whatsappClicks: {
        total: parsed.whatsappClicks?.total ?? 0,
        byPath: parsed.whatsappClicks?.byPath ?? {},
        byDay: parsed.whatsappClicks?.byDay ?? {}
      },
      serviceCounts: parsed.serviceCounts ?? base.serviceCounts,
      cityCounts: parsed.cityCounts ?? base.cityCounts,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
      streamingVideos: Array.isArray(parsed.streamingVideos)
        ? parsed.streamingVideos
        : []
    };
  } catch {
    return memoryFallback ?? emptyStore();
  }
}

async function writeStore(data: AnalyticsStoreData): Promise<void> {
  memoryFallback = data;
  try {
    await fs.mkdir(STORE_DIR, { recursive: true });
    await fs.writeFile(STORE_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.warn("[AZ Solution] Écriture locale data/az-store.json ignorée :", err);
  }
}

export async function recordPageView(rawPath: string, sessionId?: string): Promise<void> {
  const cleanPath = (rawPath || "/").split("?")[0].slice(0, 120) || "/";
  if (cleanPath.startsWith("/admin") || cleanPath.startsWith("/api")) {
    return;
  }

  const store = await readStore();
  const day = todayKey();

  store.pageViews.total += 1;
  store.pageViews.byPath[cleanPath] = (store.pageViews.byPath[cleanPath] ?? 0) + 1;
  store.pageViews.byDay[day] = (store.pageViews.byDay[day] ?? 0) + 1;

  if (sessionId) {
    const cleanSession = sessionId.trim().slice(0, 64);
    if (cleanSession && !store.pageViews.uniqueSessions.includes(cleanSession)) {
      store.pageViews.uniqueSessions.push(cleanSession);
      if (store.pageViews.uniqueSessions.length > 2000) {
        store.pageViews.uniqueSessions = store.pageViews.uniqueSessions.slice(-2000);
      }
    }
  }

  await writeStore(store);
}

export async function recordWhatsappClick(rawPath: string): Promise<void> {
  const cleanPath = (rawPath || "/").split("?")[0].slice(0, 120) || "/";
  const store = await readStore();
  const day = todayKey();

  store.whatsappClicks.total += 1;
  store.whatsappClicks.byPath[cleanPath] =
    (store.whatsappClicks.byPath[cleanPath] ?? 0) + 1;
  store.whatsappClicks.byDay[day] = (store.whatsappClicks.byDay[day] ?? 0) + 1;

  await writeStore(store);
}

export async function recordInquiryEvent(item: {
  mode: string;
  name: string;
  phone: string;
  city: string;
  serviceSlugs: string[];
  slot: string;
}): Promise<void> {
  const store = await readStore();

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

  await writeStore(store);
}

export async function getStreamingVideos(): Promise<StreamingVideoItem[]> {
  const store = await readStore();
  return store.streamingVideos;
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

  const store = await readStore();
  const item: StreamingVideoItem = {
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
  await writeStore(store);
  return { ok: true, item };
}

export async function deleteStreamingVideo(id: string): Promise<boolean> {
  const store = await readStore();
  const initialLength = store.streamingVideos.length;
  store.streamingVideos = store.streamingVideos.filter((item) => item.id !== id);
  if (store.streamingVideos.length === initialLength) {
    return false;
  }
  await writeStore(store);
  return true;
}

export async function getAdminDashboardData() {
  const store = await readStore();
  const serviceTitleMap = new Map(services.map((s) => [s.slug, s.title]));

  const rankedServices = services
    .map((service) => ({
      slug: service.slug,
      title: service.title,
      count: store.serviceCounts[service.slug] ?? 0
    }))
    .sort((a, b) => b.count - a.count);

  const totalServiceRequests = rankedServices.reduce((acc, s) => acc + s.count, 0);

  const rankedCities = Object.entries(store.cityCounts)
    .map(([city, count]) => ({ city, count }))
    .sort((a, b) => b.count - a.count);

  const topPages = Object.entries(store.pageViews.byPath)
    .map(([pagePath, views]) => ({ path: pagePath, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 8);

  const last7Days: Array<{ date: string; views: number; whatsapp: number }> = [];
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
    mostRequestedService:
      totalServiceRequests > 0 ? rankedServices[0] : null,
    rankedServices,
    totalServiceRequests,
    rankedCities,
    topPages,
    last7Days,
    recentInquiries: store.inquiries.slice(0, 20).map((item) => ({
      ...item,
      serviceTitles: item.services.map((slug) => serviceTitleMap.get(slug) ?? slug)
    })),
    streamingVideos: store.streamingVideos
  };
}
