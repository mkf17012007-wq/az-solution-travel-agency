"use client";

import { useState, useEffect } from "react";

export function CookieBanner() {
  const [accepted, setAccepted] = useState<boolean>(false);

  useEffect(() => {
    if (!localStorage.getItem("cookieAccepted")) {
      // Pas de retour, le bandeau s'affichera
    } else {
      setAccepted(true);
    }
  }, []);

  if (accepted) return null;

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
      role="alert"
    >
      <p>
        Nous utilisons des cookies pour améliorer votre expérience de navigation.
        En continuant, vous acceptez notre politique de confidentialité.
      </p>
      <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
        <button
          onClick={() => {
            localStorage.setItem("cookieAccepted", "true");
            setAccepted(true);
          }}
          style={{
            background: "var(--yellow-light, #FFEA00)",
            color: "#000",
            border: "none",
            padding: "0.5rem 1rem",
            borderRadius: "0.3rem",
            cursor: "pointer",
          }}
        >
          Accepter
        </button>
        <button
          onClick={() => {
            localStorage.setItem("cookieAccepted", "true");
            setAccepted(true);
          }}
          style={{
            background: "var(--surface, #f5f5f5)",
            color: "var(--ink-soft, #666)",
            border: "1px solid var(--ink-soft, #666)",
            padding: "0.5rem 1rem",
            borderRadius: "0.3rem",
            cursor: "pointer",
          }}
        >
          Refuser
        </button>
      </div>
    </div>
  );
}