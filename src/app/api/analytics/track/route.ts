import { NextResponse } from "next/server";
import { recordPageView, recordWhatsappClick } from "@/lib/analyticsStore";

export async function POST(request: Request) {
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
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
