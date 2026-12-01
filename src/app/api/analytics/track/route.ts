import { NextResponse } from "next/server";
import { recordPageView, recordWhatsappClick } from "@/lib/analyticsStore";
import { getClientIp } from "@/lib/clientIp";
import { checkRateLimit } from "@/lib/rateLimit";

export async function POST(request: Request) {
  const limit = await checkRateLimit(
    `analytics:${getClientIp(request)}`,
    30,
    10 * 60 * 1000
  );
  if (!limit.allowed) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  try {
    const body = (await request.json()) as {
      type?: string;
      path?: string;
      sessionId?: string;
    };

    const pagePath = typeof body.path === "string" ? body.path : "/";
    if (body.type === "whatsapp_click") {
      await recordWhatsappClick(pagePath);
    } else {
      await recordPageView(
        pagePath,
        typeof body.sessionId === "string" ? body.sessionId : undefined
      );
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    const code = (error as { code?: string })?.code ?? "erreur inconnue";
    console.error("[AZ Solution] Suivi analytique indisponible :", code);
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
