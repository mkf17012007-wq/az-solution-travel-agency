import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  isAdminConfigured,
  verifyAdminPassword
} from "@/lib/adminAuth";
import { getClientIp } from "@/lib/clientIp";
import { checkRateLimit, resetRateLimit } from "@/lib/rateLimit";

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Mot de passe administrateur non configuré sur le serveur." },
      { status: 503 }
    );
  }

  const rateLimitKey = `admin-login:${getClientIp(request)}`;
  const limit = await checkRateLimit(rateLimitKey, 5, 15 * 60 * 1000, {
    failClosed: true
  });
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Trop de tentatives de connexion. Réessayez dans ${Math.ceil(
          limit.retryAfterSeconds / 60
        )} minute(s).`
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) }
      }
    );
  }

  let body: { password?: string };
  try {
    body = (await request.json()) as { password?: string };
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  if (!verifyAdminPassword(String(body.password ?? ""))) {
    return NextResponse.json(
      { ok: false, error: "Mot de passe incorrect." },
      { status: 401 }
    );
  }

  const token = createAdminSessionToken();
  await resetRateLimit(rateLimitKey);
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });
  return response;
}
