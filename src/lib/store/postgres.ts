import { Pool } from "pg";
import { normalizeStore, type AnalyticsStoreDriver } from "./types";

const connectionString = process.env.DATABASE_URL?.trim();
const sslSetting = (process.env.DATABASE_SSL ?? "").trim().toLowerCase();
const sslDisabled = ["disable", "disabled", "false", "0"].includes(sslSetting);
const rejectUnauthorized =
  process.env.DATABASE_SSL_REJECT_UNAUTHORIZED !== "false";
const caRaw = process.env.DATABASE_SSL_CA?.trim();
const sslCa = caRaw ? caRaw.replace(/\\n/g, "\n") : undefined;

if (sslDisabled && process.env.NODE_ENV === "production") {
  console.warn(
    "[AZ Solution] DATABASE_SSL=disable en production : la connexion base n'est pas chiffree."
  );
}

if (!rejectUnauthorized && process.env.NODE_ENV === "production") {
  console.warn(
    "[AZ Solution] Verification du certificat SSL de la base desactivee (DATABASE_SSL_REJECT_UNAUTHORIZED=false)."
  );
}

export const hasPostgres = Boolean(connectionString);

function stripSslMode(value: string): string {
  try {
    const url = new URL(value);
    url.searchParams.delete("sslmode");
    url.searchParams.delete("sslaccept");
    return url.toString();
  } catch {
    return value;
  }
}

const pool = connectionString
  ? new Pool({
      connectionString: stripSslMode(connectionString),
      max: 5,
      ssl: sslDisabled
        ? false
        : sslCa
          ? { ca: sslCa, rejectUnauthorized: true }
          : { rejectUnauthorized }
    })
  : null;

let analyticsSchemaReady: Promise<void> | null = null;
let rateLimitSchemaReady: Promise<void> | null = null;

function getPool(): Pool {
  if (!pool) {
    if (process.env.VERCEL) {
      throw new Error(
        "DATABASE_URL est obligatoire sur Vercel pour l'administration et l'analytique."
      );
    }
    throw new Error("DATABASE_URL n'est pas configuré.");
  }
  return pool;
}

function isPermissionError(error: unknown): boolean {
  return (error as { code?: string })?.code === "42501";
}

async function ensureAnalyticsSchema(): Promise<void> {
  if (!analyticsSchemaReady) {
    analyticsSchemaReady = getPool()
      .query(
        "CREATE TABLE IF NOT EXISTS az_store (id text PRIMARY KEY, data jsonb NOT NULL)"
      )
      .then(() => undefined)
      .catch((error: unknown) => {
        if (isPermissionError(error)) {
          return;
        }
        analyticsSchemaReady = null;
        throw error;
      });
  }
  await analyticsSchemaReady;
}

async function ensureRateLimitSchema(): Promise<void> {
  if (!rateLimitSchemaReady) {
    rateLimitSchemaReady = getPool()
      .query(
        "CREATE TABLE IF NOT EXISTS az_rate_limits (key text PRIMARY KEY, count integer NOT NULL, reset_at bigint NOT NULL)"
      )
      .then(() => undefined)
      .catch((error: unknown) => {
        if (isPermissionError(error)) {
          return;
        }
        rateLimitSchemaReady = null;
        throw error;
      });
  }
  await rateLimitSchemaReady;
}

export const postgresStoreDriver: AnalyticsStoreDriver = {
  async withTransaction(work) {
    await ensureAnalyticsSchema();
    const client = await getPool().connect();

    try {
      await client.query("BEGIN");
      await client.query("SELECT pg_advisory_xact_lock(681327, 419)");

      const result = await client.query<{ data: unknown }>(
        "SELECT data FROM az_store WHERE id = $1",
        ["main"]
      );
      const data = normalizeStore(result.rows[0]?.data);
      const output = await work(data);

      await client.query(
        "INSERT INTO az_store (id, data) VALUES ($1, $2::jsonb) ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data",
        ["main", JSON.stringify(data)]
      );
      await client.query("COMMIT");
      return output;
    } catch (error) {
      try {
        await client.query("ROLLBACK");
      } catch {
        void 0;
      }
      throw error;
    } finally {
      client.release();
    }
  },
  async withRead(work) {
    await ensureAnalyticsSchema();
    const result = await getPool().query<{ data: unknown }>(
      "SELECT data FROM az_store WHERE id = $1",
      ["main"]
    );
    return work(normalizeStore(result.rows[0]?.data));
  }
};

export async function resetPostgresRateLimit(key: string): Promise<void> {
  if (!pool) return;
  await ensureRateLimitSchema();
  await getPool().query("DELETE FROM az_rate_limits WHERE key = $1", [
    key.slice(0, 160)
  ]);
}

export async function consumePostgresRateLimit(
  key: string,
  limit: number,
  windowMs: number
): Promise<{
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}> {
  await ensureRateLimitSchema();

  const now = Date.now();
  const resetAt = now + windowMs;
  const result = await getPool().query<{ count: string; reset_at: string }>(
    `INSERT INTO az_rate_limits (key, count, reset_at)
     VALUES ($1, 1, $3)
     ON CONFLICT (key) DO UPDATE
     SET count = CASE WHEN az_rate_limits.reset_at <= $2 THEN 1 ELSE az_rate_limits.count + 1 END,
         reset_at = CASE WHEN az_rate_limits.reset_at <= $2 THEN $3 ELSE az_rate_limits.reset_at END
     RETURNING count, reset_at`,
    [key.slice(0, 160), now, resetAt]
  );

  const row = result.rows[0];
  const count = Number(row.count);
  const nextResetAt = Number(row.reset_at);

  return {
    allowed: count <= limit,
    remaining: Math.max(0, limit - count),
    retryAfterSeconds: Math.max(1, Math.ceil((nextResetAt - now) / 1000))
  };
}
