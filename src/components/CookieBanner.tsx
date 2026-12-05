"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import {
  CONSENT_EVENT,
  readAnalyticsConsent,
  writeAnalyticsConsent,
  type AnalyticsConsent
} from "@/lib/consent";

function subscribe(callback: () => void) {
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  return readAnalyticsConsent();
}

function getServerSnapshot() {
  return null;
}

export function CookieBanner() {
  const consent = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  if (consent !== null) return null;

  const choose = (value: AnalyticsConsent) => {
    writeAnalyticsConsent(value);
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        background: "var(--navy-black, #0a0f28)",
        padding: "1rem",
        borderTop: "1px solid var(--ink-soft, #aaa)",
        zIndex: 9999,
        color: "var(--yellow-light, #FFEA00)",
      }}
      role="dialog"
      aria-live="polite"
      aria-label="Consentement aux cookies"
    >
      <p style={{ margin: "0 0 0.75rem" }}>
        Nous utilisons un outil de mesure d&apos;audience interne pour améliorer votre
        expérience. Vous pouvez accepter ou refuser ce suivi.{" "}
        <Link
          href="/confidentialite"
          style={{
            color: "inherit",
            textDecoration: "underline",
            display: "inline-flex",
            alignItems: "center",
            minHeight: "48px",
          }}
        >
          Politique de confidentialité
        </Link>
      </p>
      <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
        <button
          type="button"
          onClick={() => choose("accepted")}
          style={{
            background: "var(--yellow-light, #FFEA00)",
            color: "#000",
            border: "none",
            padding: "0.5rem 1rem",
            borderRadius: "0.3rem",
            cursor: "pointer",
            minHeight: "48px",
            minWidth: "48px",
          }}
        >
          Accepter
        </button>
        <button
          type="button"
          onClick={() => choose("refused")}
          style={{
            background: "var(--surface, #f5f5f5)",
            color: "var(--ink-soft, #666)",
            border: "1px solid var(--ink-soft, #666)",
            padding: "0.5rem 1rem",
            borderRadius: "0.3rem",
            cursor: "pointer",
            minHeight: "48px",
            minWidth: "48px",
          }}
        >
          Refuser
        </button>
      </div>
    </div>
  );
}
