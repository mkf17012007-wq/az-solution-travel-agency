import {
  consumePostgresRateLimit,
  hasPostgres,
  resetPostgresRateLimit
} from "./store/postgres";

type RateEntry = {
  count: number;
  resetAt: number;
};

type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
};

const localStore = new Map<string, RateEntry>();

function pruneExpired(now: number) {
  if (localStore.size < 500) return;
  for (const [key, entry] of localStore.entries()) {
    if (entry.resetAt <= now) {
      localStore.delete(key);
    }
  }
}

function checkLocalRateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  pruneExpired(now);

  const current = localStore.get(key);
  if (!current || current.resetAt <= now) {
    localStore.set(key, { count: 1, resetAt: now + windowMs });
    return {
      allowed: true,
      remaining: limit - 1,
      retryAfterSeconds: Math.ceil(windowMs / 1000)
    };
  }

  if (current.count >= limit) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000))
    };
  }

  current.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, limit - current.count),
    retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000))
  };
}

export async function checkRateLimit(
  key: string,
  limit = 5,
  windowMs = 10 * 60 * 1000,
  options: { failClosed?: boolean } = {}
): Promise<RateLimitResult> {
  if (!hasPostgres) {
    return checkLocalRateLimit(key, limit, windowMs);
  }

  try {
    return await consumePostgresRateLimit(key, limit, windowMs);
  } catch (error) {
    const code = (error as { code?: string })?.code ?? "erreur inconnue";
    const message =
      (error as { message?: string })?.message ?? "message indisponible";
    const failClosed = options.failClosed ?? false;
    console.error(
      `[AZ Solution] Rate limit PostgreSQL indisponible, requete ${
        failClosed ? "refusee (fail-closed)" : "autorisee (fail-open)"
      } :`,
      code,
      message
    );
    if (failClosed) {
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.ceil(windowMs / 1000)
      };
    }
    return {
      allowed: true,
      remaining: limit,
      retryAfterSeconds: 0
    };
  }
}

export async function resetRateLimit(key: string): Promise<void> {
  localStore.delete(key);

  if (!hasPostgres) return;

  try {
    await resetPostgresRateLimit(key);
  } catch (error) {
    const code = (error as { code?: string })?.code ?? "erreur inconnue";
    console.error("[AZ Solution] Reset rate limit PostgreSQL impossible :", code);
  }
}
