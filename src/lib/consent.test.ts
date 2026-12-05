import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  sendGAEvent: vi.fn(),
  sendGTMEvent: vi.fn()
}));

vi.mock("@next/third-parties/google", () => ({
  sendGAEvent: mocks.sendGAEvent,
  sendGTMEvent: mocks.sendGTMEvent
}));

import {
  CONSENT_KEY,
  readAnalyticsConsent,
  trackGaEvent,
  trackGtmEvent
} from "@/lib/consent";

beforeEach(() => {
  window.localStorage.clear();
  vi.clearAllMocks();
});

describe("consentement analytics", () => {
  it("lit le consentement accepté et refusé", () => {
    window.localStorage.setItem(CONSENT_KEY, "accepted");
    expect(readAnalyticsConsent()).toBe("accepted");

    window.localStorage.setItem(CONSENT_KEY, "refused");
    expect(readAnalyticsConsent()).toBe("refused");
  });

  it("reprend l'ancien consentement legacy", () => {
    window.localStorage.setItem("cookieAccepted", "true");
    expect(readAnalyticsConsent()).toBe("accepted");
  });

  it("n'envoie aucun événement sans consentement", () => {
    trackGtmEvent({ event: "test" });
    trackGaEvent("test", { page: "/" });

    expect(mocks.sendGTMEvent).not.toHaveBeenCalled();
    expect(mocks.sendGAEvent).not.toHaveBeenCalled();
  });

  it("n'envoie aucun événement après refus", () => {
    window.localStorage.setItem(CONSENT_KEY, "refused");
    trackGtmEvent({ event: "test" });
    trackGaEvent("test", { page: "/" });

    expect(mocks.sendGTMEvent).not.toHaveBeenCalled();
    expect(mocks.sendGAEvent).not.toHaveBeenCalled();
  });

  it("envoie GTM après acceptation", () => {
    window.localStorage.setItem(CONSENT_KEY, "accepted");
    trackGtmEvent({ event: "clic_whatsapp", page: "/" });

    expect(mocks.sendGTMEvent).toHaveBeenCalledWith({
      event: "clic_whatsapp",
      page: "/"
    });
  });

  it("envoie GA4 après acceptation", () => {
    window.localStorage.setItem(CONSENT_KEY, "accepted");
    trackGaEvent("envoi_formulaire", { page: "/contact", service: "plomberie" });

    expect(mocks.sendGAEvent).toHaveBeenCalledWith("event", "envoi_formulaire", {
      page: "/contact",
      service: "plomberie"
    });
  });

  it("ne casse pas l'action si GA4 échoue", () => {
    window.localStorage.setItem(CONSENT_KEY, "accepted");
    mocks.sendGAEvent.mockImplementationOnce(() => {
      throw new Error("gtag indisponible");
    });

    expect(() => trackGaEvent("envoi_formulaire", { page: "/" })).not.toThrow();
  });
});
