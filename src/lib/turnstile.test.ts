import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { verifyTurnstileToken } from "@/lib/turnstile";

const fetchMock = vi.fn();

function response(data: unknown, ok = true) {
  return { ok, json: async () => data };
}

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("TURNSTILE_SECRET", "");
  vi.stubEnv("TURNSTILE_HOSTNAMES", "www.azsolutionsarl.com");
  vi.stubEnv("NODE_ENV", "test");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("verifyTurnstileToken", () => {
  it("ignore la vérification hors production sans secret", async () => {
    expect(
      await verifyTurnstileToken({ token: "x", expectedAction: "contact" })
    ).toEqual({ ok: true, skipped: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("refuse en production sans secret", async () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(
      await verifyTurnstileToken({ token: "x", expectedAction: "contact" })
    ).toEqual({ ok: false });
  });

  it("refuse un token invalide", async () => {
    vi.stubEnv("TURNSTILE_SECRET", "secret");
    expect(
      (await verifyTurnstileToken({ token: "", expectedAction: "contact" })).ok
    ).toBe(false);
    expect(
      (await verifyTurnstileToken({ token: 123, expectedAction: "contact" })).ok
    ).toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("refuse quand aucun hostname autorisé n'est configuré", async () => {
    vi.stubEnv("TURNSTILE_SECRET", "secret");
    vi.stubEnv("TURNSTILE_HOSTNAMES", "");
    expect(
      (await verifyTurnstileToken({ token: "tok", expectedAction: "contact" }))
        .ok
    ).toBe(false);
  });

  it("accepte une vérification valide et transmet l'IP", async () => {
    vi.stubEnv("TURNSTILE_SECRET", "secret");
    fetchMock.mockResolvedValue(
      response({
        success: true,
        action: "contact",
        hostname: "www.azsolutionsarl.com"
      })
    );

    const result = await verifyTurnstileToken({
      token: "tok",
      expectedAction: "contact",
      remoteIp: "1.2.3.4"
    });

    expect(result).toEqual({ ok: true });
    const body = fetchMock.mock.calls[0][1].body as URLSearchParams;
    expect(body.get("secret")).toBe("secret");
    expect(body.get("remoteip")).toBe("1.2.3.4");
  });

  it("n'envoie pas l'IP inconnue", async () => {
    vi.stubEnv("TURNSTILE_SECRET", "secret");
    fetchMock.mockResolvedValue(
      response({
        success: true,
        action: "contact",
        hostname: "www.azsolutionsarl.com"
      })
    );

    await verifyTurnstileToken({
      token: "tok",
      expectedAction: "contact",
      remoteIp: "unknown"
    });

    const body = fetchMock.mock.calls[0][1].body as URLSearchParams;
    expect(body.get("remoteip")).toBeNull();
  });

  it("refuse une action ou un hostname non conformes", async () => {
    vi.stubEnv("TURNSTILE_SECRET", "secret");
    fetchMock.mockResolvedValueOnce(
      response({
        success: true,
        action: "autre",
        hostname: "www.azsolutionsarl.com"
      })
    );
    expect(
      (await verifyTurnstileToken({ token: "tok", expectedAction: "contact" }))
        .ok
    ).toBe(false);

    fetchMock.mockResolvedValueOnce(
      response({ success: true, action: "contact", hostname: "evil.com" })
    );
    expect(
      (await verifyTurnstileToken({ token: "tok", expectedAction: "contact" }))
        .ok
    ).toBe(false);
  });

  it("refuse une réponse HTTP en erreur", async () => {
    vi.stubEnv("TURNSTILE_SECRET", "secret");
    fetchMock.mockResolvedValue(response({}, false));
    expect(
      (await verifyTurnstileToken({ token: "tok", expectedAction: "contact" }))
        .ok
    ).toBe(false);
  });

  it("refuse en cas d'erreur réseau", async () => {
    vi.stubEnv("TURNSTILE_SECRET", "secret");
    fetchMock.mockRejectedValue(new Error("network"));
    expect(
      (await verifyTurnstileToken({ token: "tok", expectedAction: "contact" }))
        .ok
    ).toBe(false);
  });
});
