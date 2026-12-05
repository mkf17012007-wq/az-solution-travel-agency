"use client";

import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  CONSENT_EVENT,
  hasAnalyticsConsent,
  trackGaEvent,
  trackGtmEvent
} from "@/lib/consent";

const SESSION_KEY = "az_visitor_session";
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-M3F8WJJC";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim();

function serviceFromPath(path: string) {
  const match = path.match(/^\/services\/([^/]+)/);
  return match ? match[1] : "general";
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
    window.addEventListener(CONSENT_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CONSENT_EVENT, sync);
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
    if (!consented || pathname?.startsWith("/admin")) return;

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const link = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      if (link.href.includes("wa.me/")) {
        const currentPath = pathname || "/";
        const service = serviceFromPath(currentPath);
        sendBeaconEvent({
          type: "whatsapp_click",
          path: currentPath
        });
        trackGtmEvent({
          event: "clic_whatsapp",
          page: currentPath,
          service
        });
        trackGaEvent("clic_whatsapp", {
          page: currentPath,
          service
        });
      }
    };

    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, [consented, pathname]);

  if (!consented || pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      {GTM_ID && <GoogleTagManager gtmId={GTM_ID} />}
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
    </>
  );
}
