import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { getYears } from "@/lib/results";
import { getSiteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("hours");

  const siteUrl = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/results`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/about-us`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  try {
    const years = await getYears();
    const raceRoutes: MetadataRoute.Sitemap = years.flatMap((year) =>
      year.races.map((race) => ({
        url: `${siteUrl}/results/${encodeURIComponent(year.year)}/${encodeURIComponent(race.name)}`,
        lastModified: race.modified ? new Date(race.modified * 1000) : now,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }))
    );
    return [...staticRoutes, ...raceRoutes];
  } catch {
    return staticRoutes;
  }
}
