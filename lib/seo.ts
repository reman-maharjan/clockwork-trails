import { existsSync } from "node:fs";
import path from "node:path";
import { raceImage } from "@/lib/race-meta";

export const SITE_NAME = "Clockwork Trails";
export const DEFAULT_TITLE = "Clockwork Trails | Precision Race Chip Timing in Nepal";
export const SITE_DESCRIPTION =
  "Nepal's trail running, MTB enduro, and mountain sports chip timing company powered by SPORTident and SiTiming. Instant split tracking and live race results.";
export const DEFAULT_OG_IMAGE = "/images/hero-trail.jpg";

export function getSiteUrl(): string {
  const candidates = [
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined,
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined,
    "https://clockwork-trails.vercel.app",
  ];

  for (const raw of candidates) {
    const trimmed = raw?.trim();
    if (!trimmed) continue;
    const withProtocol = /^https?:\/\//i.test(trimmed)
      ? trimmed
      : `https://${trimmed}`;
    return withProtocol.replace(/\/+$/, "");
  }

  return "https://clockwork-trails.vercel.app";
}

export function resolvePublicRaceImage(racePath: string): string {
  const candidate = raceImage(racePath);
  const fullPath = path.join(
    process.cwd(),
    "public",
    candidate.replace(/^\/+/, "")
  );
  return existsSync(fullPath) ? candidate : "/races/default.jpg";
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
