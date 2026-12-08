// lib/race-meta.ts
type Meta = { title: string; image?: string };

export const raceMeta: Record<string, Meta> = {
  '2026/xterra': { title: 'XTERRA Nepal', image: '/races/xterra.jpg' },
  '2026/mtr': { title: 'Your full race name here' },
  '2026/ncs': { title: 'Your full race name here' },
  '2026/IOCC': { title: 'IOCC' },
  // add the rest whenever you like
};

// Fallback: "NationalMTBDownhill2024" → "National MTB Downhill"
export function raceTitle(path: string, name: string) {
  return (
    raceMeta[path]?.title ??
    name
      .replace(/\d{4}$/, '')
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/^./, (c) => c.toUpperCase())
  );
}

export function raceImage(path: string) {
  return raceMeta[path]?.image ?? '/races/default.jpg';
}
