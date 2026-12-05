import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";
import { services } from "@/content/home";
import { availabilitySlots, clientCities } from "@/content/pages";
import { validateInquiry, type ValidatedInquiry } from "@/lib/contactSchema";
import { sendInquiryEmails } from "@/lib/mailer";

vi.mock("nodemailer", () => ({
  default: { createTransport: vi.fn() }
}));

const createTransport = vi.mocked(nodemailer.createTransport);

function makeInquiry(withEmail = false): ValidatedInquiry {
  const result = validateInquiry({
    mode: "contact",
    name: "Jean Test",
    phone: "+237 6 51 00 00 00",
    email: withEmail ? "jean@example.com" : "",
    city: clientCities[0],
    services: [services[0].slug],
    slot: availabilitySlots[0]
  });
  if (!result.ok) throw new Error("Fixture invalide");
  return result.data;
}

function configureSmtp() {
  vi.stubEnv("SMTP_HOST", "smtp.example.com");
  vi.stubEnv("SMTP_USER", "user@example.com");
  vi.stubEnv("SMTP_PASS", "secret");
}

beforeEach(() => {
  createTransport.mockReset();
  vi.stubEnv("SMTP_HOST", "");
  vi.stubEnv("SMTP_USER", "");
  vi.stubEnv("SMTP_PASS", "");
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("sendInquiryEmails", () => {
  it("n'envoie rien quand SMTP n'est pas configuré", async () => {
    const result = await sendInquiryEmails(makeInquiry());
    expect(result).toEqual({
      configured: false,
      emailSent: false,
      acknowledgmentSent: false
    });
    expect(createTransport).not.toHaveBeenCalled();
  });

  it("envoie l'e-mail commercial et l'accusé de réception", async () => {
    configureSmtp();
    const sendMail = vi.fn().mockResolvedValue({});
    createTransport.mockReturnValue({
      sendMail
    } as unknown as Transporter);

    const result = await sendInquiryEmails(makeInquiry(true));

    expect(result).toEqual({
      configured: true,
      emailSent: true,
      acknowledgmentSent: true
    });
    expect(sendMail).toHaveBeenCalledTimes(2);
  });

  it("reste un succès si l'accusé de réception échoue", async () => {
    configureSmtp();
    const sendMail = vi
      .fn()
      .mockResolvedValueOnce({})
      .mockRejectedValueOnce(new Error("ack failure"));
    createTransport.mockReturnValue({
      sendMail
    } as unknown as Transporter);

    const result = await sendInquiryEmails(makeInquiry(true));

    expect(result).toEqual({
      configured: true,
      emailSent: true,
      acknowledgmentSent: false
    });
  });
});
