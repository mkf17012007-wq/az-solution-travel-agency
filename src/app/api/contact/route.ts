import { NextResponse } from "next/server";
import { siteConfig, whatsappHref } from "@/config/site";
import { recordInquiryEvent } from "@/lib/analyticsStore";
import { formatInquirySummary, validateInquiry } from "@/lib/contactSchema";
import { sendInquiryEmails } from "@/lib/mailer";
import { checkRateLimit } from "@/lib/rateLimit";
import { verifyTurnstileToken } from "@/lib/turnstile";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const limit = checkRateLimit(`contact:${clientIp}`);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Trop de demandes envoyées en peu de temps. Réessayez dans ${Math.ceil(
          limit.retryAfterSeconds / 60
        )} minute(s) ou contactez-nous directement sur WhatsApp.`
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) }
      }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Format de requête invalide." },
      { status: 400 }
    );
  }

  // Honeypot check: silent success without forwarding spam
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      emailSent: false,
      acknowledgmentSent: false,
      summary: "",
      whatsappLinks: []
    });
  }

  const validation = validateInquiry(body);
  if (!validation.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: validation.error,
        fieldErrors: validation.fieldErrors
      },
      { status: 400 }
    );
  }

  const turnstile = await verifyTurnstileToken({
    token: body.turnstileToken,
    expectedAction: validation.data.mode,
    remoteIp: clientIp
  });

  if (!turnstile.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: "La vérification anti-spam a échoué. Rechargez le contrôle et réessayez."
      },
      { status: 403 }
    );
  }

  const summary = formatInquirySummary(validation.data);
  const whatsappLinks = siteConfig.whatsappContacts.map((contact) => ({
    id: contact.id,
    label: contact.label,
    role: contact.role,
    href: whatsappHref(summary, contact.number)
  }));

  await recordInquiryEvent({
    mode: validation.data.mode,
    name: validation.data.name,
    phone: validation.data.phone,
    city: validation.data.city,
    serviceSlugs: validation.data.serviceSlugs,
    slot: validation.data.slot
  });

  try {
    const delivery = await sendInquiryEmails(validation.data);
    return NextResponse.json({
      ok: true,
      emailSent: delivery.emailSent,
      acknowledgmentSent: delivery.acknowledgmentSent,
      summary,
      whatsappLinks
    });
  } catch (error) {
    console.error("[AZ Solution] Erreur d'envoi e-mail :", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "L'envoi par e-mail a échoué temporairement. Vous pouvez envoyer votre demande directement sur WhatsApp.",
        summary,
        whatsappLinks
      },
      { status: 502 }
    );
  }
}
