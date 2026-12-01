import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";
import { buildInquiryEmails, type ValidatedInquiry } from "./contactSchema";

export type MailDeliveryResult = {
  configured: boolean;
  emailSent: boolean;
  acknowledgmentSent: boolean;
};

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) {
    return null;
  }

  const port = Number(process.env.SMTP_PORT || "465");
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === "true"
      : port === 465;

  return {
    host,
    port: Number.isFinite(port) ? port : 465,
    secure,
    auth: { user, pass },
    from: process.env.SMTP_FROM?.trim() || `"${siteConfig.name}" <${user}>`,
    to: process.env.CONTACT_TO_EMAIL?.trim() || siteConfig.email
  };
}

/**
 * Sends the commercial evaluation email and, when provided, a visitor acknowledgment.
 */
export async function sendInquiryEmails(
  inquiry: ValidatedInquiry
): Promise<MailDeliveryResult> {
  const smtp = getSmtpConfig();
  if (!smtp) {
    console.info(
      "[AZ Solution] SMTP non configuré : demande qualifiée prête pour WhatsApp.",
      { services: inquiry.serviceSlugs, mode: inquiry.mode }
    );
    return {
      configured: false,
      emailSent: false,
      acknowledgmentSent: false
    };
  }

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: smtp.auth
  });

  const emails = buildInquiryEmails(inquiry);

  await transporter.sendMail({
    from: smtp.from,
    to: smtp.to,
    replyTo: inquiry.email || undefined,
    subject: emails.commercialSubject,
    text: emails.summaryText,
    html: emails.commercialHtml
  });

  let acknowledgmentSent = false;
  if (inquiry.email) {
    try {
      await transporter.sendMail({
        from: smtp.from,
        to: inquiry.email,
        subject: emails.ackSubject,
        text: emails.ackText,
        html: emails.ackHtml
      });
      acknowledgmentSent = true;
    } catch (err) {
      const code = (err as { code?: string })?.code ?? "erreur inconnue";
      console.warn("[AZ Solution] Échec de l'accusé de réception visiteur :", code);
    }
  }

  return {
    configured: true,
    emailSent: true,
    acknowledgmentSent
  };
}
