import { promises as fs } from "node:fs";
import path from "node:path";
import {
  emptyStore,
  normalizeStore,
  type AnalyticsStoreData,
  type AnalyticsStoreDriver
} from "./types";

const STORE_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(STORE_DIR, "az-store.json");

let memoryFallback: AnalyticsStoreData | null = null;
let queue: Promise<void> = Promise.resolve();

async function readStore(): Promise<AnalyticsStoreData> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    return normalizeStore(JSON.parse(raw));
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

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task);
  queue = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

export const localStoreDriver: AnalyticsStoreDriver = {
  withTransaction(work) {
    return enqueue(async () => {
      const data = await readStore();
      const result = await work(data);
      await writeStore(data);
      return result;
    });
  },
  withRead(work) {
    return enqueue(async () => {
      const data = await readStore();
      return work(data);
    });
  }
};
