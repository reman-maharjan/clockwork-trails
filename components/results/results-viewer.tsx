"use client";

import { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import type { ParsedRacePage, ParsedTable, TableHeaderGroup } from "@/lib/results";

type ResultsViewerProps = {
  data: ParsedRacePage;
};

type SortState = {
  colIndex: number;
  direction: "asc" | "desc";
  isPositionKey: boolean;
} | null;

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function stripCellToText(html: string): string {
  return decodeHtmlEntities(html.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, ""))
    .replace(/\s+/g, " ")
    .trim();
}

function renderCell(raw: string) {
  if (!raw) return <span className="text-[#8ba6b0]">—</span>;

  const flagMatch = raw.match(
    /<div\s+class="flag\s+([^"]+)"[^>]*?(?:title="([^"]*)")?[^>]*>(?:<span>([^<]*)<\/span>)?<\/div>/i
  );
  if (flagMatch) {
    const code = (flagMatch[3] || flagMatch[1] || "").trim();
    const title = flagMatch[2]?.trim() || code;
    return (
      <span
        title={title}
        className="inline-flex items-center rounded-md border border-primary-200 bg-primary-50 px-2 py-0.5 text-[11px] font-semibold tracking-wider text-primary-800"
      >
        {code}
      </span>
    );
  }

  const lines = raw.split(/<br\s*\/?>/i);
  const renderedLines = lines
    .map((line, lineIdx) => {
      const tokens: React.ReactNode[] = [];
      const spanRegex = /<span\s+class="([^"]*)">([\s\S]*?)<\/span>/gi;
      let lastIndex = 0;
      let match: RegExpExecArray | null;
      let partKey = 0;

      while ((match = spanRegex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          const plain = decodeHtmlEntities(line.slice(lastIndex, match.index).replace(/<[^>]+>/g, "")).trim();
          if (plain) tokens.push(<Fragment key={partKey++}>{plain}</Fragment>);
        }

        const classes = match[1].split(/\s+/);
        const content = decodeHtmlEntities(match[2].replace(/<[^>]+>/g, "")).trim();

        if (content) {
          if (classes.includes("disq")) {
            tokens.push(
              <span
                key={partKey++}
                className="inline-block rounded-full border border-rose-200 bg-rose-50 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-rose-700"
              >
                {content}
              </span>
            );
          } else if (classes.includes("discarded")) {
            tokens.push(
              <span
                key={partKey++}
                className="text-[#7e9ba6] line-through"
                title="Discarded stage/lap"
              >
                {content}
              </span>
            );
          } else if (classes.includes("fastest")) {
            tokens.push(
              <span
                key={partKey++}
                className="font-semibold text-primary-600"
                title="Fastest split"
              >
                {content}
              </span>
            );
          } else {
            tokens.push(<Fragment key={partKey++}>{content}</Fragment>);
          }
        }

        lastIndex = spanRegex.lastIndex;
      }

      if (lastIndex < line.length) {
        const tail = decodeHtmlEntities(line.slice(lastIndex).replace(/<[^>]+>/g, "")).trim();
        if (tail) tokens.push(<Fragment key={partKey++}>{tail}</Fragment>);
      }

      if (tokens.length === 0) return null;

      return (
        <div
          key={lineIdx}
          className={lineIdx > 0 ? "mt-0.5 text-xs text-[#4d7683]" : undefined}
        >
          {tokens}
        </div>
      );
    })
    .filter(Boolean);

  if (renderedLines.length === 0) {
    return <span className="text-[#8ba6b0]">—</span>;
  }

  return <>{renderedLines}</>;
}

function compareValues(aRaw: string, bRaw: string, isPositionKey: boolean): number {
  const a = stripCellToText(aRaw);
  const b = stripCellToText(bRaw);

  const aEmpty = !a || a === "—";
  const bEmpty = !b || b === "—";
  if (aEmpty && bEmpty) return 0;
  if (aEmpty) return 1;
  if (bEmpty) return -1;

  if (isPositionKey) {
    const aNum = Number(a);
    const bNum = Number(b);
    if (!Number.isNaN(aNum) && !Number.isNaN(bNum)) {
      return aNum - bNum;
    }
  }

  const aNum = Number(a.replace(/[^\d.-]/g, ""));
  const bNum = Number(b.replace(/[^\d.-]/g, ""));
  if (/^\d+$/.test(a) && /^\d+$/.test(b) && !Number.isNaN(aNum) && !Number.isNaN(bNum)) {
    return aNum - bNum;
  }

  return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

function alignClass(align: "left" | "right" | "center") {
  if (align === "right") return "text-right";
  if (align === "center") return "text-center";
  return "text-left";
}

export function ResultsViewer({ data }: ResultsViewerProps) {
  const defaultTableId = useMemo(() => {
    const firstWithRows = data.tables.find((t) => t.rows.length > 0);
    return firstWithRows?.id ?? data.tables[0]?.id ?? null;
  }, [data.tables]);

  const [selectedTableId, setSelectedTableId] = useState<number | null>(defaultTableId);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortState, setSortState] = useState<SortState>(null);
  const [activeDetails, setActiveDetails] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const toggle of data.detailToggles) {
      initial[toggle.key] = toggle.defaultChecked;
    }
    return initial;
  });

  const activeTable: ParsedTable | undefined = useMemo(
    () => data.tables.find((t) => t.id === selectedTableId) ?? data.tables[0],
    [data.tables, selectedTableId]
  );

  const tableDetailKeys = useMemo(() => {
    if (!activeTable) return new Set<string>();
    const set = new Set<string>();
    for (const col of activeTable.columns) {
      if (col.detailSet) set.add(col.detailSet);
    }
    return set;
  }, [activeTable]);

  const relevantToggles = useMemo(
    () => data.detailToggles.filter((t) => tableDetailKeys.has(t.key)),
    [data.detailToggles, tableDetailKeys]
  );

  const visibleColumns = useMemo(() => {
    if (!activeTable) return [];
    return activeTable.columns.filter((col) => {
      if (col.isSortKey) return false;
      if (!col.detailSet) return true;
      return Boolean(activeDetails[col.detailSet]);
    });
  }, [activeTable, activeDetails]);

  const visibleGroups = useMemo(() => {
    if (!activeTable) return [];
    const visibleSet = new Set(visibleColumns.map((c) => c.index));
    const result: Array<{
      group: TableHeaderGroup;
      visibleCols: typeof visibleColumns;
    }> = [];

    for (const group of activeTable.groups) {
      const cols = group.colIndices
        .filter((idx) => visibleSet.has(idx))
        .map((idx) => activeTable.columns[idx]);
      if (cols.length > 0) {
        result.push({ group, visibleCols: cols });
      }
    }
    return result;
  }, [activeTable, visibleColumns]);

  const filteredAndSortedRows = useMemo(() => {
    if (!activeTable) return [];
    const q = searchQuery.trim().toLowerCase();

    const filtered = q
      ? activeTable.rows.filter((row) =>
          row.some((cell, idx) => {
            const col = activeTable.columns[idx];
            if (col?.isSortKey) return false;
            return stripCellToText(cell).toLowerCase().includes(q);
          })
        )
      : activeTable.rows;

    if (!sortState) return filtered;

    const sorted = [...filtered].sort((a, b) => {
      const cmp = compareValues(
        a[sortState.colIndex] ?? "",
        b[sortState.colIndex] ?? "",
        sortState.isPositionKey
      );
      return sortState.direction === "asc" ? cmp : -cmp;
    });
    return sorted;
  }, [activeTable, searchQuery, sortState]);

  const handleSelectTable = (id: number) => {
    setSelectedTableId(id);
    setSortState(null);
  };

  const handleToggleSort = (colIndex: number, isPositionKey: boolean) => {
    setSortState((prev) => {
      if (prev && prev.colIndex === colIndex) {
        if (prev.direction === "asc") {
          return { colIndex, direction: "desc", isPositionKey };
        }
        return null;
      }
      return { colIndex, direction: "asc", isPositionKey };
    });
  };

  const toggleDetail = (key: string) => {
    setActiveDetails((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (data.error) {
    return (
      <div className="rounded-2xl border border-primary-100 bg-white p-8 text-center shadow-xs">
        <p className="text-base font-medium text-primary-900">{data.error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Event metadata banner */}
      {(data.eventDate || data.pageStatus || data.subtitle || data.updatedAt) && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary-100 bg-white px-5 py-4 shadow-xs">
          <div className="flex flex-wrap items-center gap-3">
            {data.pageStatus && (
              <span
                className={
                  data.pageStatus.toLowerCase() === "final"
                    ? "inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-xs font-semibold text-emerald-700"
                    : "inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-3 py-0.5 text-xs font-semibold text-amber-800"
                }
              >
                {data.pageStatus} Results
              </span>
            )}
            {data.subtitle && (
              <span className="text-sm font-semibold text-primary-900">
                {data.subtitle}
              </span>
            )}
            {data.eventDate && (
              <span className="text-sm text-[#3b6572]">{data.eventDate}</span>
            )}
          </div>
          {data.updatedAt && (
            <span className="text-xs text-[#5c8491]">{data.updatedAt}</span>
          )}
        </div>
      )}

      {/* Submenu / Hub navigation links when present */}
      {data.submenuLinks.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {data.submenuLinks.map((item) =>
            item.isExternal ? (
              <a
                key={`${item.href}-${item.label}`}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-primary-200 bg-white px-4 py-2 text-sm font-medium text-primary-800 shadow-xs transition-colors hover:border-primary-400 hover:bg-primary-50"
              >
                {item.label} ↗
              </a>
            ) : (
              <Link
                key={`${item.href}-${item.label}`}
                href={item.href}
                className="rounded-xl border border-primary-200 bg-white px-4 py-2 text-sm font-medium text-primary-800 shadow-xs transition-colors hover:border-primary-400 hover:bg-primary-50"
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      )}

      {/* No tables in this file (e.g. hub overview page or unstarted stage) */}
      {data.tables.length === 0 ? (
        <div className="rounded-2xl border border-primary-100 bg-white p-8 text-center shadow-xs">
          <p className="text-base font-medium text-primary-900">
            {data.submenuLinks.length > 0
              ? "Select a stage or category above to view race results."
              : "No results have been published for this view yet."}
          </p>
        </div>
      ) : (
        <>
          {/* Controls bar: Category selector, search, and detail toggles */}
          <div className="space-y-4 rounded-2xl border border-primary-100 bg-white p-4 shadow-xs sm:p-5">
            <div className="grid gap-4 md:grid-cols-2">
              {/* Category / Course dropdown */}
              <div>
                <label
                  htmlFor="category-select"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#3b6572]"
                >
                  Category / Course
                </label>
                <select
                  id="category-select"
                  value={activeTable?.id ?? ""}
                  onChange={(e) => handleSelectTable(Number(e.target.value))}
                  className="w-full rounded-xl border border-primary-200 bg-[#f6fbfc] px-3.5 py-2.5 text-sm font-medium text-primary-900 outline-none transition-colors focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-200"
                >
                  {data.menuGroups.length > 0
                    ? data.menuGroups.map((group, gi) =>
                        group.label ? (
                          <optgroup key={gi} label={group.label}>
                            {group.options.map((opt) => {
                              const tbl = data.tables.find((t) => t.id === opt.tableId);
                              const count = tbl?.rows.length ?? 0;
                              return (
                                <option key={opt.tableId} value={opt.tableId}>
                                  {opt.label} ({count})
                                </option>
                              );
                            })}
                          </optgroup>
                        ) : (
                          group.options.map((opt) => {
                            const tbl = data.tables.find((t) => t.id === opt.tableId);
                            const count = tbl?.rows.length ?? 0;
                            return (
                              <option key={opt.tableId} value={opt.tableId}>
                                {opt.label} ({count})
                              </option>
                            );
                          })
                        )
                      )
                    : data.tables.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.title} ({t.rows.length})
                        </option>
                      ))}
                </select>
              </div>

              {/* Search input */}
              <div>
                <label
                  htmlFor="results-search"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#3b6572]"
                >
                  Search Athlete, Bib, or Team
                </label>
                <div className="relative">
                  <input
                    id="results-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Type a name, bib number, team, or country..."
                    className="w-full rounded-xl border border-primary-200 bg-[#f6fbfc] px-3.5 py-2.5 pr-10 text-sm text-primary-900 placeholder:text-[#6b8b96] outline-none transition-colors focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-200"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md px-1.5 py-0.5 text-xs font-medium text-[#3b6572] hover:bg-primary-100 hover:text-primary-900"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Detail / Split column toggles */}
            {relevantToggles.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 border-t border-primary-100 pt-3.5">
                <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-[#3b6572]">
                  Columns:
                </span>
                {relevantToggles.map((toggle) => {
                  const checked = Boolean(activeDetails[toggle.key]);
                  const labelText = toggle.label.replace(/^Display\s+/i, "");
                  return (
                    <button
                      key={toggle.key}
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleDetail(toggle.key)}
                      className={
                        checked
                          ? "inline-flex items-center gap-1.5 rounded-full border border-primary-500 bg-primary-500 px-3 py-1 text-xs font-semibold text-white transition-colors"
                          : "inline-flex items-center gap-1.5 rounded-full border border-primary-200 bg-[#f6fbfc] px-3 py-1 text-xs font-medium text-primary-900 transition-colors hover:border-primary-400 hover:bg-primary-50"
                      }
                    >
                      <span>{checked ? "✓" : "+"}</span>
                      <span>{labelText}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Active Table Card */}
          {activeTable && (
            <section className="overflow-hidden rounded-2xl border border-primary-100 bg-white shadow-xs">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-primary-100 bg-[#f6fbfc] px-5 py-4">
                <div>
                  <h2 className="text-lg font-bold text-primary-900 sm:text-xl">
                    {activeTable.title}
                  </h2>
                  {activeTable.info && (
                    <p className="mt-0.5 text-xs font-medium text-[#3b6572]">
                      {activeTable.info}
                    </p>
                  )}
                </div>
                <span className="text-xs font-medium text-[#3b6572]">
                  {filteredAndSortedRows.length}
                  {searchQuery.trim() ? ` of ${activeTable.rows.length}` : ""}{" "}
                  {activeTable.rows.length === 1 ? "result" : "results"}
                </span>
              </div>

              {activeTable.rows.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#3b6572]">
                  {activeTable.emptyMessage || "No results recorded for this category."}
                </div>
              ) : filteredAndSortedRows.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#3b6572]">
                  No participants matched &ldquo;{searchQuery.trim()}&rdquo;.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-primary-200 bg-primary-50/70 text-xs font-semibold uppercase tracking-wider text-primary-900">
                        {visibleGroups.map(({ group, visibleCols }, gi) => {
                          const hasSingleSort = group.sortButtons.length === 1;
                          const singleSort = hasSingleSort ? group.sortButtons[0] : null;
                          const singleFallbackIdx = visibleCols[0]?.index ?? 0;

                          return (
                            <th
                              key={gi}
                              colSpan={visibleCols.length}
                              className={`whitespace-nowrap px-3.5 py-3 ${alignClass(
                                group.align
                              )} ${
                                group.sectionStart
                                  ? "border-l border-primary-200"
                                  : ""
                              }`}
                            >
                              <div
                                className={`inline-flex items-center gap-1.5 ${
                                  group.align === "right"
                                    ? "justify-end"
                                    : group.align === "center"
                                    ? "justify-center"
                                    : "justify-start"
                                }`}
                              >
                                {group.sortButtons.length <= 1 ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleToggleSort(
                                        singleSort
                                          ? singleSort.colIndex
                                          : singleFallbackIdx,
                                        Boolean(singleSort)
                                      )
                                    }
                                    title={singleSort?.title || `Sort by ${group.label}`}
                                    className="inline-flex items-center gap-1 hover:text-primary-600"
                                  >
                                    <span>{group.label}</span>
                                    {sortState?.colIndex ===
                                      (singleSort
                                        ? singleSort.colIndex
                                        : singleFallbackIdx) && (
                                      <span className="text-primary-600">
                                        {sortState.direction === "asc" ? "↑" : "↓"}
                                      </span>
                                    )}
                                  </button>
                                ) : (
                                  <>
                                    <span>{group.label}</span>
                                    <span className="inline-flex items-center gap-1">
                                      {group.sortButtons.map((sb) => {
                                        const isActive =
                                          sortState?.colIndex === sb.colIndex;
                                        return (
                                          <button
                                            key={sb.colIndex}
                                            type="button"
                                            title={sb.title}
                                            onClick={() =>
                                              handleToggleSort(sb.colIndex, true)
                                            }
                                            className={`rounded px-1.5 py-0.5 text-[10px] font-bold transition-colors ${
                                              isActive
                                                ? "bg-primary-500 text-white"
                                                : "bg-white text-primary-700 border border-primary-200 hover:bg-primary-100"
                                            }`}
                                          >
                                            {sb.label || "↕"}
                                            {isActive
                                              ? sortState.direction === "asc"
                                                ? "↑"
                                                : "↓"
                                              : ""}
                                          </button>
                                        );
                                      })}
                                    </span>
                                  </>
                                )}
                              </div>
                            </th>
                          );
                        })}
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-primary-100">
                      {filteredAndSortedRows.map((row, rowIdx) => (
                        <tr
                          key={rowIdx}
                          className="transition-colors odd:bg-white even:bg-[#f9fcfd] hover:bg-primary-50/50"
                        >
                          {visibleColumns.map((col) => (
                            <td
                              key={col.index}
                              className={`whitespace-nowrap px-3.5 py-2.5 text-primary-900 ${alignClass(
                                col.align
                              )} ${
                                col.sectionStart
                                  ? "border-l border-primary-100"
                                  : ""
                              }`}
                            >
                              {renderCell(row[col.index] ?? "")}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
}
