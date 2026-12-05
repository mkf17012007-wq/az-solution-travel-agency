import { beforeEach, describe, expect, it, vi } from "vitest";

const mockState = vi.hoisted(() => ({
  hasPostgres: false,
  shouldThrow: false
}));

vi.mock("./store/postgres", () => ({
  get hasPostgres() {
    return mockState.hasPostgres;
  },
  consumePostgresRateLimit: vi.fn(async () => {
    if (mockState.shouldThrow) {
      throw new Error("database down");
    }
    return { allowed: true, remaining: 3, retryAfterSeconds: 10 };
  }),
  resetPostgresRateLimit: vi.fn(async () => undefined)
}));

import { checkRateLimit, resetRateLimit } from "@/lib/rateLimit";

function uniqueKey(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2)}`;
}

beforeEach(() => {
  mockState.hasPostgres = false;
  mockState.shouldThrow = false;
});

describe("checkRateLimit — store local", () => {
  it("autorise jusqu'à la limite puis bloque", async () => {
    const key = uniqueKey("limit");
    for (let i = 0; i < 3; i += 1) {
      expect((await checkRateLimit(key, 3, 60_000)).allowed).toBe(true);
    }
    const blocked = await checkRateLimit(key, 3, 60_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
  });

  it("isole les compteurs par clé", async () => {
    const a = uniqueKey("a");
    const b = uniqueKey("b");
    await checkRateLimit(a, 1, 60_000);
    expect((await checkRateLimit(a, 1, 60_000)).allowed).toBe(false);
    expect((await checkRateLimit(b, 1, 60_000)).allowed).toBe(true);
  });

  it("réinitialise une clé", async () => {
    const key = uniqueKey("reset");
    await checkRateLimit(key, 1, 60_000);
    expect((await checkRateLimit(key, 1, 60_000)).allowed).toBe(false);
    await resetRateLimit(key);
    expect((await checkRateLimit(key, 1, 60_000)).allowed).toBe(true);
  });
});

describe("checkRateLimit — panne PostgreSQL", () => {
  it("laisse passer en fail-open par défaut", async () => {
    mockState.hasPostgres = true;
    mockState.shouldThrow = true;
    const result = await checkRateLimit(uniqueKey("open"), 5, 60_000);
    expect(result.allowed).toBe(true);
  });

  it("refuse en fail-closed quand demandé (login admin)", async () => {
    mockState.hasPostgres = true;
    mockState.shouldThrow = true;
    const result = await checkRateLimit(uniqueKey("closed"), 5, 60_000, {
      failClosed: true
    });
    expect(result.allowed).toBe(false);
    expect(result.retryAfterSeconds).toBe(60);
  });
});
