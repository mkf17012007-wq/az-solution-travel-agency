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
        background: "#fff",
        padding: "1rem",
        borderTop: "1px solid #ccc",
        zIndex: 9999,
        color: "#222",
      }}
      role="alert"
    >
      <p>
        Nous utilisons des cookies pour améliorer votre expérience de navigation.
        En continuant, vous acceptez notre politique de confidentialité.
      </p>
      <button
        onClick={() => {
          localStorage.setItem("cookieAccepted", "true");
          setAccepted(true);
        }}
      >
        Accepter
      </button>
    </div>
  );
}
