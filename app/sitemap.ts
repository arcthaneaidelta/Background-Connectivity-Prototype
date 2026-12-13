import type { MetadataRoute } from "next";
import { insightArticles } from "@/lib/data/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://adrianmercer.example.com";

  const staticRoutes = [
    "",
    "/about",
    "/work",
    "/insights",
    "/press",
    "/contact",
    "/discovery",
    "/editor-preview",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-11-02"),
  }));

  const articleRoutes = insightArticles.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified: new Date(article.updatedAt),
  }));

  return [...staticRoutes, ...articleRoutes];
}
