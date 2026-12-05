import { describe, expect, it } from "vitest";
import { getClientIp } from "@/lib/clientIp";

function makeRequest(headers: Record<string, string>): Request {
  return new Request("https://example.com", { headers });
}

describe("getClientIp", () => {
  it("privilégie x-vercel-forwarded-for", () => {
    const ip = getClientIp(
      makeRequest({
        "x-vercel-forwarded-for": "1.2.3.4",
        "x-forwarded-for": "9.9.9.9"
      })
    );
    expect(ip).toBe("1.2.3.4");
  });

  it("retombe sur x-forwarded-for", () => {
    expect(getClientIp(makeRequest({ "x-forwarded-for": "5.6.7.8" }))).toBe(
      "5.6.7.8"
    );
  });

  it("prend la première IP d'une liste", () => {
    expect(
      getClientIp(makeRequest({ "x-forwarded-for": "5.6.7.8, 10.0.0.1" }))
    ).toBe("5.6.7.8");
  });

  it("renvoie unknown sans en-tête exploitable", () => {
    expect(getClientIp(makeRequest({}))).toBe("unknown");
    expect(getClientIp(makeRequest({ "x-forwarded-for": "nope" }))).toBe(
      "unknown"
    );
  });
});
