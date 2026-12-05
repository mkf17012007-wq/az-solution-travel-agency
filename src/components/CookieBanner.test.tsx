import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { ReactNode } from "react";

vi.mock("next/link", () => ({
  default: function MockLink({
    href,
    children
  }: {
    href: string;
    children: ReactNode;
  }) {
    return <a href={href}>{children}</a>;
  }
}));

import { CookieBanner } from "@/components/CookieBanner";
import { CONSENT_KEY, readAnalyticsConsent } from "@/lib/consent";

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
});

describe("CookieBanner", () => {
  it("s'affiche quand aucun choix n'est enregistré", async () => {
    render(<CookieBanner />);
    expect(
      await screen.findByRole("dialog", { name: /consentement aux cookies/i })
    ).toBeInTheDocument();
  });

  it("enregistre l'acceptation puis se ferme", async () => {
    const user = userEvent.setup();
    render(<CookieBanner />);
    await user.click(await screen.findByRole("button", { name: /accepter/i }));

    expect(readAnalyticsConsent()).toBe("accepted");
    expect(
      screen.queryByRole("dialog", { name: /consentement aux cookies/i })
    ).toBeNull();
  });

  it("enregistre le refus puis se ferme", async () => {
    const user = userEvent.setup();
    render(<CookieBanner />);
    await user.click(await screen.findByRole("button", { name: /refuser/i }));

    expect(readAnalyticsConsent()).toBe("refused");
    expect(
      screen.queryByRole("dialog", { name: /consentement aux cookies/i })
    ).toBeNull();
  });

  it("ne s'affiche pas si un choix existe déjà", async () => {
    window.localStorage.setItem(CONSENT_KEY, "accepted");
    render(<CookieBanner />);
    await waitFor(() => {
      expect(
        screen.queryByRole("dialog", { name: /consentement aux cookies/i })
      ).toBeNull();
    });
  });
});
