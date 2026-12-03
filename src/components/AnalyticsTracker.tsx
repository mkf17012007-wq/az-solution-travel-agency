"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const SESSION_KEY = "az_visitor_session";
const CONSENT_KEY = "az_cookie_consent";

function hasAnalyticsConsent(): boolean {
  try {
    return localStorage.getItem(CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

function getSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const created =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.sessionStorage.setItem(SESSION_KEY, created);
    return created;
  } catch {
    return "";
  }
}

function sendBeaconEvent(payload: Record<string, string>) {
  const body = JSON.stringify(payload);
  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      navigator.sendBeacon("/api/analytics/track", blob);
      return;
    }
    void fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true
    });
  } catch {
    // Analytics must never interrupt navigation
  }
}

export function AnalyticsTracker() {
  const pathname = usePathname();
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const sync = () => setConsented(hasAnalyticsConsent());
    sync();
    window.addEventListener("az-consent-changed", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("az-consent-changed", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  useEffect(() => {
    if (!consented || !pathname || pathname.startsWith("/admin")) return;
    sendBeaconEvent({
      type: "pageview",
      path: pathname,
      sessionId: getSessionId()
    });
  }, [consented, pathname]);

  useEffect(() => {
    if (!consented) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      if (link.href.includes("wa.me/")) {
        sendBeaconEvent({
          type: "whatsapp_click",
          path: pathname || "/"
        });
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [consented, pathname]);

  return null;
}
