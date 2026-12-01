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

export type AnalyticsStoreData = {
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

export type StoreWork<T> = (data: AnalyticsStoreData) => T | Promise<T>;

export interface AnalyticsStoreDriver {
  withTransaction<T>(work: StoreWork<T>): Promise<T>;
  withRead<T>(work: StoreWork<T>): Promise<T>;
}

export function emptyStore(): AnalyticsStoreData {
  return {
    pageViews: { total: 0, byPath: {}, byDay: {}, uniqueSessions: [] },
    whatsappClicks: { total: 0, byPath: {}, byDay: {} },
    serviceCounts: {},
    cityCounts: {},
    inquiries: [],
    streamingVideos: []
  };
}

export function normalizeStore(value: unknown): AnalyticsStoreData {
  const parsed = (value ?? {}) as Partial<AnalyticsStoreData>;
  const base = emptyStore();

  return {
    pageViews: {
      total: parsed.pageViews?.total ?? base.pageViews.total,
      byPath: parsed.pageViews?.byPath ?? base.pageViews.byPath,
      byDay: parsed.pageViews?.byDay ?? base.pageViews.byDay,
      uniqueSessions: Array.isArray(parsed.pageViews?.uniqueSessions)
        ? parsed.pageViews.uniqueSessions
        : base.pageViews.uniqueSessions
    },
    whatsappClicks: {
      total: parsed.whatsappClicks?.total ?? base.whatsappClicks.total,
      byPath: parsed.whatsappClicks?.byPath ?? base.whatsappClicks.byPath,
      byDay: parsed.whatsappClicks?.byDay ?? base.whatsappClicks.byDay
    },
    serviceCounts: parsed.serviceCounts ?? base.serviceCounts,
    cityCounts: parsed.cityCounts ?? base.cityCounts,
    inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : base.inquiries,
    streamingVideos: Array.isArray(parsed.streamingVideos)
      ? parsed.streamingVideos
      : base.streamingVideos
  };
}
