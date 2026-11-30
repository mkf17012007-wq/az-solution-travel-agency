import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { servicePages, visaSlugs } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${siteConfig.domain}`;
  const now = new Date();

  const staticRoutes = [
    "",
    "/a-propos",
    "/temoignages",
    "/contact",
    "/mentions-legales",
    "/confidentialite"
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8
  }));

  const serviceRoutes = Object.values(servicePages)
    .filter((page) => !page.parent)
    .map((page) => ({
      url: `${baseUrl}/services/${page.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.9
    }));

  const visaRoutes = visaSlugs.map((visa) => ({
    url: `${baseUrl}/services/immigration/${visa}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85
  }));

  return [...staticRoutes, ...serviceRoutes, ...visaRoutes];
}
