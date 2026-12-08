// lib/results.ts
import * as cheerio from 'cheerio';

export type RaceFile = { file: string; modified: number };
export type Race = { name: string; path: string; files: RaceFile[]; modified: number };
export type Year = { year: string; races: Race[] };

const enc = (p: string) => p.split('/').map(encodeURIComponent).join('/');

function getBaseUrl(): string {
  const base = process.env.RESULTS_BASE_URL?.trim().replace(/\/+$/, '');
  if (!base) {
    throw new Error('RESULTS_BASE_URL environment variable is not set');
  }
  return base;
}

export async function getYears(): Promise<Year[]> {
  const base = getBaseUrl();
  const res = await fetch(`${base}/list.php`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`list.php failed: ${res.status}`);
  return res.json();
}

export async function getRace(year: string, name: string) {
  const years = await getYears();
  return years.find((y) => y.year === year)?.races.find((r) => r.name === name);
}

// "index_event1.html" → "Event 1", "100K & 100M/index.html" → "100K & 100M"
export function fileLabel(file: string) {
  const parts = file.replace(/\.html?$/i, '').split('/');
  const base = parts.pop()!;
  const folder = parts.join(' / ');
  if (base === 'index') return folder || 'Overall';
  const label = base
    .replace(/^index_/, '')
    .replace(/_teams$/, '')
    .replace(/event(\d+)/, 'Event $1')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return folder ? `${folder} – ${label}` : label;
}

export function defaultFile(race: Race) {
  return race.files.find((f) => f.file === 'index.html')?.file ?? race.files[0]?.file;
}

export async function getRaceContent(race: Race, file: string) {
  const base = getBaseUrl();
  const raceBase = `${base}/${enc(race.path)}/`;
  const fileUrl = raceBase + enc(file);

  const res = await fetch(fileUrl, { next: { revalidate: 30 } });
  if (!res.ok) {
    return { styles: '', links: '', body: '<p>Could not load results.</p>' };
  }
  const $ = cheerio.load(await res.text());

  // Fix relative links so they don't point at the Vercel site
  $('[href], [src]').each((_, el) => {
    const attr = $(el).attr('href') !== undefined ? 'href' : 'src';
    const val = $(el).attr(attr);
    if (!val || /^(#|mailto:|javascript:|tel:|data:)/i.test(val)) return;

    let abs: string;
    try {
      abs = new URL(val, fileUrl).href;
    } catch {
      return;
    }

    // Links to another result page in the same race → stay inside your site
    if (attr === 'href' && /\.html?$/i.test(abs) && abs.startsWith(raceBase)) {
      const rel = decodeURIComponent(abs.slice(raceBase.length));
      $(el).attr('href', `?file=${encodeURIComponent(rel)}`);
    } else {
      $(el).attr(attr, abs); // CSS, images, etc. load from cPanel
    }
  });

  const styles = $('style')
    .map((_, s) => $(s).html())
    .get()
    .join('\n');
  const links = $('head link[rel="stylesheet"]').toString();
  return { styles, links, body: $('body').html() ?? '' };
}
