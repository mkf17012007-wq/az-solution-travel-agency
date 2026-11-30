export type ParsedVideoEmbed = {
  kind: "iframe" | "video";
  embedUrl: string;
  platform: string;
  originalUrl: string;
};

/**
 * Converts a social network or streaming video URL (YouTube, Facebook, Instagram,
 * TikTok, Vimeo, or direct MP4/WebM) into a lightweight embeddable player URL.
 */
export function parseVideoEmbed(rawUrl: string): ParsedVideoEmbed | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return null;
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
  const pathname = parsed.pathname;

  // YouTube (watch, youtu.be, shorts, embed)
  if (host === "youtu.be") {
    const id = pathname.split("/").filter(Boolean)[0];
    if (id) {
      return {
        kind: "iframe",
        embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`,
        platform: "YouTube",
        originalUrl: trimmed
      };
    }
  }
  if (host === "youtube.com" || host === "m.youtube.com") {
    const vParam = parsed.searchParams.get("v");
    const shortsMatch = pathname.match(/^\/shorts\/([^/?#]+)/);
    const embedMatch = pathname.match(/^\/embed\/([^/?#]+)/);
    const id = vParam || shortsMatch?.[1] || embedMatch?.[1];
    if (id) {
      return {
        kind: "iframe",
        embedUrl: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`,
        platform: "YouTube",
        originalUrl: trimmed
      };
    }
  }

  // Vimeo
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const match = pathname.match(/\/(?:video\/)?(\d+)/);
    if (match?.[1]) {
      return {
        kind: "iframe",
        embedUrl: `https://player.vimeo.com/video/${match[1]}`,
        platform: "Vimeo",
        originalUrl: trimmed
      };
    }
  }

  // Facebook (watch, videos, reel, fb.watch)
  if (
    host === "facebook.com" ||
    host === "m.facebook.com" ||
    host === "web.facebook.com" ||
    host === "fb.watch"
  ) {
    return {
      kind: "iframe",
      embedUrl: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
        trimmed
      )}&show_text=false&width=560`,
      platform: "Facebook",
      originalUrl: trimmed
    };
  }

  // Instagram (reel, p, tv)
  if (host === "instagram.com") {
    const match = pathname.match(/^\/(reel|p|tv)\/([^/?#]+)/);
    if (match?.[1] && match?.[2]) {
      return {
        kind: "iframe",
        embedUrl: `https://www.instagram.com/${match[1]}/${encodeURIComponent(match[2])}/embed`,
        platform: "Instagram",
        originalUrl: trimmed
      };
    }
  }

  // TikTok
  if (host === "tiktok.com" || host === "vm.tiktok.com") {
    const match = pathname.match(/\/video\/(\d+)/);
    if (match?.[1]) {
      return {
        kind: "iframe",
        embedUrl: `https://www.tiktok.com/embed/v2/${match[1]}`,
        platform: "TikTok",
        originalUrl: trimmed
      };
    }
  }

  // Direct streaming media file (.mp4, .webm, .ogg, .m3u8)
  if (/\.(mp4|webm|ogg|m3u8)(\?.*)?$/i.test(pathname)) {
    return {
      kind: "video",
      embedUrl: trimmed,
      platform: "Streaming",
      originalUrl: trimmed
    };
  }

  return null;
}
