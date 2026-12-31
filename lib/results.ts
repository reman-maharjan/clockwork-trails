// lib/results.ts
import { cache } from 'react';
import * as cheerio from 'cheerio';

export type RaceFile = { file: string; modified: number };
export type Race = { name: string; path: string; files: RaceFile[]; modified: number };
export type Year = { year: string; races: Race[] };

export type DetailToggle = {
  key: string; // e.g. "detail-set0"
  label: string; // e.g. "Display Details"
  defaultChecked: boolean;
};

export type SubmenuLink = {
  label: string;
  href: string;
  isExternal: boolean;
};

export type MenuGroup = {
  label?: string;
  options: { tableId: number; label: string }[];
};

export type TableColumn = {
  index: number;
  detailSet: string | null; // null => always visible ("detail-set")
  isSortKey: boolean;
  align: 'left' | 'right' | 'center';
  sectionStart: boolean;
  sectionEnd: boolean;
  isSearchable: boolean;
};

export type TableHeaderGroup = {
  label: string;
  colIndices: number[];
  sortButtons: { colIndex: number; label: string; title: string }[];
  align: 'left' | 'right' | 'center';
  sectionStart: boolean;
  sectionEnd: boolean;
};

export type ParsedTable = {
  id: number;
  title: string;
  info?: string;
  emptyMessage?: string;
  groups: TableHeaderGroup[];
  columns: TableColumn[];
  rows: string[][];
};

export type ParsedRacePage = {
  eventName: string;
  eventDate?: string;
  pageStatus?: string;
  subtitle?: string;
  updatedAt?: string;
  submenuLinks: SubmenuLink[];
  detailToggles: DetailToggle[];
  menuGroups: MenuGroup[];
  tables: ParsedTable[];
  error?: string;
};

const enc = (p: string) => p.split('/').map(encodeURIComponent).join('/');

function getBaseUrl(): string {
  const base = process.env.RESULTS_BASE_URL?.trim().replace(/\/+$/, '');
  if (!base) {
    throw new Error('RESULTS_BASE_URL environment variable is not set');
  }
  return base;
}

export const getYears = cache(async (): Promise<Year[]> => {
  const base = getBaseUrl();
  const res = await fetch(`${base}/list.php`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`list.php failed: ${res.status}`);
  return res.json();
});

export const getRace = cache(async (year: string, name: string) => {
  const years = await getYears();
  return years.find((y) => y.year === year)?.races.find((r) => r.name === name);
});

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

function parseAlign(classes: string): 'left' | 'right' | 'center' {
  const tokens = classes.split(/\s+/);
  if (tokens.includes('right')) return 'right';
  if (tokens.includes('centre') || tokens.includes('center')) return 'center';
  return 'left';
}

function isDefaultCheckedToggle(label: string, key: string): boolean {
  if (key === 'detail-set0') return true;
  const lower = label.toLowerCase();
  return (
    lower.includes('event') ||
    lower.includes('stage') ||
    lower.includes('class') ||
    lower.includes('activit')
  );
}

/**
 * Extracts per-table row arrays from SiTiming inline `<script>` blocks.
 * Supports v2/v3 (`function getData(tableNumber)`) and v4 (`initDataTable`).
 */
function extractTableDataMap($: cheerio.CheerioAPI): Map<number, string[][]> {
  const map = new Map<number, string[][]>();

  $('script:not([src])').each((_, el) => {
    const code = $(el).html();
    if (!code) return;
    if (!code.includes('getData') && !code.includes('initDataTable')) return;

    const matches = [...code.matchAll(/if\s*\(\s*tableNumber\s*==\s*(\d+)\s*\)/g)];
    for (let i = 0; i < matches.length; i++) {
      const tableId = Number(matches[i][1]);
      const startIdx = matches[i].index ?? 0;
      const nextIdx =
        i + 1 < matches.length ? (matches[i + 1].index ?? code.length) : code.length;
      const slice = code.slice(startIdx, nextIdx);

      const arrStart = slice.indexOf('[[');
      if (arrStart === -1) {
        if (slice.includes('[]')) {
          map.set(tableId, []);
        }
        continue;
      }

      let depth = 0;
      let inStr = false;
      let esc = false;
      let endIdx = -1;
      for (let j = arrStart; j < slice.length; j++) {
        const ch = slice[j];
        if (esc) {
          esc = false;
          continue;
        }
        if (ch === '\\' && inStr) {
          esc = true;
          continue;
        }
        if (ch === '"') {
          inStr = !inStr;
          continue;
        }
        if (!inStr) {
          if (ch === '[') depth++;
          else if (ch === ']') {
            depth--;
            if (depth === 0) {
              endIdx = j + 1;
              break;
            }
          }
        }
      }

      if (endIdx === -1) continue;
      try {
        const parsed = JSON.parse(slice.slice(arrStart, endIdx));
        if (Array.isArray(parsed)) {
          map.set(tableId, parsed);
        }
      } catch {
        // Ignore malformed block
      }
    }
  });

  return map;
}

function rewriteLink(val: string, fileUrl: string, raceBase: string): { href: string; isExternal: boolean } | null {
  if (!val || /^(#|mailto:|javascript:|tel:)/i.test(val)) return null;
  try {
    const abs = new URL(val, fileUrl).href;
    if (/\.html?$/i.test(abs) && abs.startsWith(raceBase)) {
      const rel = decodeURIComponent(abs.slice(raceBase.length));
      return { href: `?file=${encodeURIComponent(rel)}`, isExternal: false };
    }
    return { href: abs, isExternal: true };
  } catch {
    return null;
  }
}

export const getRaceData = cache(async (race: Race, file: string): Promise<ParsedRacePage> => {
  const base = getBaseUrl();
  const raceBase = `${base}/${enc(race.path)}/`;
  const fileUrl = raceBase + enc(file);

  const res = await fetch(fileUrl, { next: { revalidate: 30 } });
  if (!res.ok) {
    return {
      eventName: race.name,
      submenuLinks: [],
      detailToggles: [],
      menuGroups: [],
      tables: [],
      error: 'Could not load results.',
    };
  }

  const html = await res.text();
  const $ = cheerio.load(html);

  const h2s = $('#container_bp > h2')
    .map((_, el) => $(el).text().trim())
    .get()
    .filter(Boolean);

  const eventName =
    $('meta[name="sitiming:eventname"]').attr('content')?.trim() || h2s[0] || race.name;
  const eventDate =
    $('#container_bp > h3').first().text().trim() ||
    $('meta[name="sitiming:eventdate"]').attr('content')?.trim() ||
    undefined;
  const pageStatus = $('meta[name="sitiming:pagestatus"]').attr('content')?.trim() || undefined;
  const subtitle = h2s.length > 1 ? h2s[1] : undefined;
  const updatedAt =
    $('#footer_b .update_time').first().text().trim() ||
    $('#footer_b_right p').first().text().trim() ||
    undefined;

  const submenuLinks: SubmenuLink[] = [];
  $('.submenu a').each((_, el) => {
    const label = $(el).text().trim();
    const rawHref = $(el).attr('href')?.trim() ?? '';
    const rewritten = rewriteLink(rawHref, fileUrl, raceBase);
    if (label && rewritten) {
      submenuLinks.push({ label, ...rewritten });
    }
  });

  const detailToggles: DetailToggle[] = [];
  $('#table-filter input.detail-selector').each((_, el) => {
    const id = $(el).attr('id')?.trim();
    if (!id) return;
    const match = id.match(/^showdetail(\d+)$/);
    if (!match) return;
    const key = `detail-set${match[1]}`;
    const label = $(`label[for="${id}"]`).first().text().trim() || key;
    detailToggles.push({
      key,
      label,
      defaultChecked: isDefaultCheckedToggle(label, key),
    });
  });

  const menuGroups: MenuGroup[] = [];
  const $menu = $('#table-menu');
  if ($menu.length > 0) {
    const $optgroups = $menu.children('optgroup');
    if ($optgroups.length > 0) {
      $optgroups.each((_, og) => {
        const groupLabel = $(og).attr('label')?.trim();
        const options: { tableId: number; label: string }[] = [];
        $(og)
          .find('option')
          .each((__, opt) => {
            const val = $(opt).attr('value');
            const label = $(opt).text().trim();
            if (val !== undefined && val !== '' && /^\d+$/.test(val) && label) {
              options.push({ tableId: Number(val), label });
            }
          });
        if (options.length > 0) {
          menuGroups.push({ label: groupLabel, options });
        }
      });
    } else {
      const options: { tableId: number; label: string }[] = [];
      $menu.find('option').each((_, opt) => {
        const val = $(opt).attr('value');
        const label = $(opt).text().trim();
        if (val !== undefined && val !== '' && /^\d+$/.test(val) && label) {
          options.push({ tableId: Number(val), label });
        }
      });
      if (options.length > 0) {
        menuGroups.push({ options });
      }
    }
  }

  const dataMap = extractTableDataMap($);
  const tables: ParsedTable[] = [];

  $('.results-block').each((_, block) => {
    const blockId = $(block).attr('id') ?? '';
    const idMatch = blockId.match(/^results-block(\d+)$/);
    if (!idMatch) return;
    const tableId = Number(idMatch[1]);

    const title =
      $(block).find('.results-block-title h3').first().text().trim() || `Table ${tableId + 1}`;
    const info = $(block).find('.results-block-info').first().text().trim() || undefined;
    const emptyMessage =
      $(block).find('.not-started p').first().text().trim() || undefined;

    const $table = $(block).find(`table#results-table${tableId}`);
    if ($table.length === 0) return;

    const $headerRows = $table.find('thead tr');
    const $topRow = $headerRows.first();
    const $metaRow = $headerRows.last();

    const columns: TableColumn[] = [];
    const sortClassToColIdx = new Map<string, number>();

    $metaRow.find('th').each((colIdx, th) => {
      const classAttr = $(th).attr('class') ?? '';
      const tokens = classAttr.split(/\s+/).filter(Boolean);
      const colClasses = $(th).attr('data-column-classes') ?? '';
      const colTokens = colClasses.split(/\s+/).filter(Boolean);

      const sortToken = tokens.find((t) => /^results-sort\d+$/.test(t));
      if (sortToken) {
        sortClassToColIdx.set(sortToken, colIdx);
      }

      const detailToken = tokens.find((t) => /^detail-set\d+$/.test(t)) ?? null;
      const isSearchable = tokens.some((t) => t.startsWith('search-column'));

      columns.push({
        index: colIdx,
        detailSet: detailToken,
        isSortKey: Boolean(sortToken),
        align: parseAlign(colClasses),
        sectionStart: colTokens.includes('section-start'),
        sectionEnd: colTokens.includes('section-end'),
        isSearchable,
      });
    });

    const groups: TableHeaderGroup[] = [];
    let cursor = 0;
    $topRow.find('th').each((_, th) => {
      const colspan = Math.max(1, Number($(th).attr('colspan') ?? '1') || 1);
      const colIndices: number[] = [];
      for (let k = 0; k < colspan && cursor < columns.length; k++, cursor++) {
        colIndices.push(cursor);
      }

      const sortButtons: { colIndex: number; label: string; title: string }[] = [];
      $(th)
        .find('button.sort')
        .each((__, btn) => {
          const btnClasses = ($(btn).attr('class') ?? '').split(/\s+/);
          const sortClass = btnClasses.find((c) => /^results-sort\d+$/.test(c));
          if (!sortClass) return;
          const sortColIdx = sortClassToColIdx.get(sortClass);
          if (sortColIdx === undefined) return;
          sortButtons.push({
            colIndex: sortColIdx,
            label: $(btn).text().trim(),
            title: $(btn).attr('title')?.trim() || 'Sort',
          });
        });

      const $clone = $(th).clone();
      $clone.find('button').remove();
      const label = $clone.text().replace(/\s+/g, ' ').trim();
      const thClasses = $(th).attr('class') ?? '';
      const thTokens = thClasses.split(/\s+/).filter(Boolean);

      groups.push({
        label,
        colIndices,
        sortButtons,
        align: parseAlign(thClasses),
        sectionStart: thTokens.includes('section-start'),
        sectionEnd: thTokens.includes('section-end'),
      });
    });

    let rows = dataMap.get(tableId) ?? [];
    if (rows.length === 0) {
      const staticRows: string[][] = [];
      $table.find('tbody tr').each((_, tr) => {
        const cells = $(tr)
          .find('td')
          .map((__, td) => $(td).html() ?? '')
          .get();
        if (cells.length > 0) staticRows.push(cells);
      });
      if (staticRows.length > 0) rows = staticRows;
    }

    tables.push({
      id: tableId,
      title,
      info,
      emptyMessage,
      groups,
      columns,
      rows,
    });
  });

  return {
    eventName,
    eventDate,
    pageStatus,
    subtitle,
    updatedAt,
    submenuLinks,
    detailToggles,
    menuGroups,
    tables,
  };
});
