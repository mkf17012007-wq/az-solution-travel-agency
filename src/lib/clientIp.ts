import { isIP } from "node:net";

function normalizeCandidate(value: string | null): string | null {
  if (!value) return null;

  let candidate = value.split(",")[0]?.trim() ?? "";
  if (candidate.startsWith("[")) {
    const end = candidate.indexOf("]");
    candidate = end > -1 ? candidate.slice(1, end) : "";
  } else if (!isIP(candidate)) {
    candidate = candidate.replace(/:\d+$/, "");
  }

  return isIP(candidate) ? candidate : null;
}

export function getClientIp(request: Request): string {
  const headers = [
    request.headers.get("x-vercel-forwarded-for"),
    request.headers.get("x-forwarded-for"),
    request.headers.get("x-real-ip")
  ];

  for (const header of headers) {
    const ip = normalizeCandidate(header);
    if (ip) return ip;
  }

  return "unknown";
}
