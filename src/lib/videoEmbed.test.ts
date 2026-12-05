import { describe, expect, it } from "vitest";
import { parseVideoEmbed } from "@/lib/videoEmbed";

describe("parseVideoEmbed", () => {
  it("convertit une URL YouTube watch", () => {
    const result = parseVideoEmbed(
      "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    );
    expect(result?.platform).toBe("YouTube");
    expect(result?.embedUrl).toBe(
      "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"
    );
  });

  it("convertit une URL youtu.be", () => {
    const result = parseVideoEmbed("https://youtu.be/dQw4w9WgXcQ");
    expect(result?.platform).toBe("YouTube");
    expect(result?.embedUrl).toContain("/embed/dQw4w9WgXcQ");
  });

  it("convertit une URL YouTube Shorts", () => {
    const result = parseVideoEmbed("https://www.youtube.com/shorts/abc123");
    expect(result?.embedUrl).toContain("/embed/abc123");
  });

  it("convertit une URL Vimeo", () => {
    const result = parseVideoEmbed("https://vimeo.com/123456789");
    expect(result?.platform).toBe("Vimeo");
    expect(result?.embedUrl).toBe("https://player.vimeo.com/video/123456789");
  });

  it("convertit une URL TikTok", () => {
    const result = parseVideoEmbed("https://www.tiktok.com/@user/video/123456");
    expect(result?.platform).toBe("TikTok");
    expect(result?.embedUrl).toContain("/embed/v2/123456");
  });

  it("détecte un fichier mp4 direct", () => {
    const result = parseVideoEmbed("https://cdn.example.com/clip.mp4");
    expect(result?.kind).toBe("video");
    expect(result?.platform).toBe("Streaming");
  });

  it("rejette une URL non vidéo", () => {
    expect(parseVideoEmbed("https://example.com")).toBeNull();
  });

  it("rejette une chaîne vide ou invalide", () => {
    expect(parseVideoEmbed("")).toBeNull();
    expect(parseVideoEmbed("pas une url")).toBeNull();
  });

  it("rejette les protocoles non http(s)", () => {
    expect(parseVideoEmbed("ftp://example.com/video.mp4")).toBeNull();
  });
});
