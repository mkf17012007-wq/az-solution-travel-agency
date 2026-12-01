import { NextResponse } from "next/server";
import { siteConfig, whatsappHref } from "@/config/site";
import { recordInquiryEvent } from "@/lib/analyticsStore";
import { getClientIp } from "@/lib/clientIp";
import { formatInquirySummary, validateInquiry } from "@/lib/contactSchema";
import { sendInquiryEmails } from "@/lib/mailer";
import { checkRateLimit } from "@/lib/rateLimit";
import { verifyTurnstileToken } from "@/lib/turnstile";

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const limit = await checkRateLimit(`contact:${clientIp}`);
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

  try {
    const delivery = await sendInquiryEmails(validation.data);

    try {
      await recordInquiryEvent({
        mode: validation.data.mode,
        name: validation.data.name,
        phone: validation.data.phone,
        city: validation.data.city,
        serviceSlugs: validation.data.serviceSlugs,
        slot: validation.data.slot
      });
    } catch (error) {
      const code = (error as { code?: string })?.code ?? "erreur inconnue";
      console.error("[AZ Solution] Enregistrement analytique indisponible :", code);
    }

    return NextResponse.json({
      ok: true,
      emailSent: delivery.emailSent,
      acknowledgmentSent: delivery.acknowledgmentSent,
      summary,
      whatsappLinks
    });
  } catch (error) {
    const code = (error as { code?: string })?.code ?? "erreur inconnue";
    const message =
      (error as { message?: string })?.message ?? "message indisponible";
    console.error("[AZ Solution] Erreur d'envoi e-mail :", code, message);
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
