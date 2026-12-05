import { sendGAEvent, sendGTMEvent } from "@next/third-parties/google";

export const CONSENT_KEY = "az_cookie_consent";
export const LEGACY_CONSENT_KEY = "cookieAccepted";
export const CONSENT_EVENT = "az-consent-changed";

export type AnalyticsConsent = "accepted" | "refused";

/**
 * Reads the persisted analytics consent choice from localStorage.
 */
export function readAnalyticsConsent(): AnalyticsConsent | null {
  try {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (stored === "accepted" || stored === "refused") return stored;
    if (localStorage.getItem(LEGACY_CONSENT_KEY) === "true") return "accepted";
    return null;
  } catch {
    return null;
  }
}

export function hasAnalyticsConsent(): boolean {
  return readAnalyticsConsent() === "accepted";
}

/**
 * Persists the visitor's analytics consent choice and notifies listeners.
 */
export function writeAnalyticsConsent(value: AnalyticsConsent): void {
  try {
    localStorage.setItem(CONSENT_KEY, value);
    localStorage.removeItem(LEGACY_CONSENT_KEY);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  } catch {
    // Stockage bloqué : le bandeau est simplement masqué.
  }
}

/**
 * Pushes an event to Google Tag Manager only when the visitor accepted analytics.
 */
export function trackGtmEvent(data: Record<string, unknown>): void {
  if (!hasAnalyticsConsent()) return;
  try {
    sendGTMEvent(data);
  } catch {
    // Analytics must never interrupt user actions.
  }
}

/**
 * Sends a GA4 event only when the visitor accepted analytics.
 */
export function trackGaEvent(eventName: string, params: Record<string, unknown>): void {
  if (!hasAnalyticsConsent()) return;
  try {
    sendGAEvent("event", eventName, params);
  } catch {
    // Analytics must never interrupt user actions.
  }
}
