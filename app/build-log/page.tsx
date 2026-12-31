"use client";

import { useState, useEffect } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { BuildLogCard } from "@/components/build-log-card";
import { BuildLogSkeleton } from "@/components/build-log-skeleton";
import { queryWorkLogs } from "@/lib/work-logs-query";
import type { WorkLogEntry } from "@/lib/github-logs";

const PAGE_SIZE = 10;

export default function BuildLogPage() {
  const [logs, setLogs] = useState<WorkLogEntry[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [tags, setTags] = useState<string[]>([]);
  const [source, setSource] = useState<"sqlite" | "github">("sqlite");
  const [searchInput, setSearchInput] = useState("");
  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [page, setPage] = useState(1);

  const trimmedSearch = searchInput.trim();

  function beginQuery() {
    setLoading(true);
    setError(null);
  }

  // Debounce typing so we don't run a query on every keystroke.
  useEffect(() => {
    if (trimmedSearch === query) return;
    const timer = window.setTimeout(() => {
      beginQuery();
      setQuery(trimmedSearch);
      setPage(1);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [trimmedSearch, query]);

  useEffect(() => {
    let cancelled = false;

    queryWorkLogs({
      search: query,
      tag: selectedTag,
      page,
      pageSize: PAGE_SIZE,
    })
      .then((result) => {
        if (cancelled) return;
        setLogs(result.logs);
        setTotal(result.total);
        setTotalPages(result.totalPages);
        setTags(result.tags);
        setSource(result.source);
        if (result.page !== page) setPage(result.page);
      })
      .catch((err) => {
        if (cancelled) return;
        console.error("Failed to query work logs:", err);
        setError("Failed to load work logs. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [query, selectedTag, page, attempt]);

  const statusDot = error
    ? "bg-rose-400"
    : loading
      ? "bg-amber-300"
      : "bg-aqua";
  const statusText = error
    ? "Failed to load"
    : loading
      ? "Querying index..."
      : source === "sqlite"
        ? "SQLite · in-browser"
        : "Live from GitHub";
  const statusTextColor = error
    ? "text-rose-300"
    : loading
      ? "text-amber-200"
      : "text-aqua";

  const hasActiveFilters = trimmedSearch.length > 0 || selectedTag.length > 0;

  function clearFilters() {
    beginQuery();
    setSearchInput("");
    setQuery("");
    setSelectedTag("");
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-8 py-4 sm:py-8">
      <header className="flex flex-col gap-5 border-b border-white/10 pb-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-aqua">
          07 / Transmissions
        </p>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionHeading>Build Log</SectionHeading>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist sm:text-base">
              Recent AI Driven Development work logs, indexed at build time and
              queried in your browser with{" "}
              <code className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[0.85em] text-aqua">
                SQLite
              </code>
              . Search by keyword or filter by tag.
            </p>
          </div>

          <div className="flex w-fit shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="relative flex h-2 w-2">
              <span
                className={`absolute inline-flex h-full w-full animate-ping rounded-full ${statusDot} opacity-60`}
              />
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${statusDot}`}
              />
            </span>
            <span className={statusTextColor}>{statusText}</span>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="flex-1">
            <span className="sr-only">Search work logs</span>
            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search title, content, or tags…"
              className="w-full rounded-full border border-white/10 bg-void/60 px-4 py-2.5 text-sm text-cream placeholder:text-slate-blue transition-colors focus:border-aqua/50 focus:outline-none"
            />
          </label>
          <div className="flex shrink-0 items-center gap-3">
            {!loading && !error && (
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
                {total} {total === 1 ? "entry" : "entries"}
              </span>
            )}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="cursor-pointer rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cream transition-colors hover:border-aqua/35 hover:text-aqua"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[9px] uppercase tracking-[0.2em] text-mist/60">
              Tags
            </span>
            {tags.map((tag) => {
              const isSelected = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    beginQuery();
                    setSelectedTag(isSelected ? "" : tag);
                    setPage(1);
                  }}
                  className={`cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] transition-colors ${
                    isSelected
                      ? "border-aqua/60 bg-aqua/15 text-aqua"
                      : "border-white/10 bg-white/[0.03] text-cream/70 hover:border-aqua/30 hover:text-cream"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {error ? (
        <div className="flex flex-col gap-4 rounded-2xl border border-rose-400/25 bg-rose-400/[0.06] p-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-rose-300">
              Transmission interrupted
            </p>
            <p className="mt-2 text-sm leading-relaxed text-cream/80">{error}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              beginQuery();
              setAttempt((n) => n + 1);
            }}
            className="w-fit cursor-pointer rounded-full border border-rose-300/30 bg-rose-400/10 px-4 py-2 text-sm font-semibold text-rose-200 transition-colors hover:bg-rose-400/20"
          >
            Try again
          </button>
        </div>
      ) : loading ? (
        <BuildLogSkeleton />
      ) : logs.length === 0 ? (
        <div className="flex flex-col items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-8">
          <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-mist">
            {hasActiveFilters
              ? "No work logs match your search."
              : "No work log entries found in the SQLite index."}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="cursor-pointer rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-cream transition-colors hover:border-aqua/35 hover:text-aqua"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-4" aria-busy={loading}>
          {logs.map((log) => (
            <BuildLogCard key={log.date} log={log} />
          ))}
          {totalPages > 1 && (
            <nav
              aria-label="Build log pagination"
              className="flex items-center justify-center gap-4 pt-4"
            >
              <button
                type="button"
                onClick={() => {
                  beginQuery();
                  setPage((p) => Math.max(1, p - 1));
                }}
                disabled={page === 1}
                className="cursor-pointer rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cream transition-colors hover:border-aqua/35 hover:text-aqua disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-cream"
              >
                ← Prev
              </button>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                Page {page} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => {
                  beginQuery();
                  setPage((p) => Math.min(totalPages, p + 1));
                }}
                disabled={page === totalPages}
                className="cursor-pointer rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cream transition-colors hover:border-aqua/35 hover:text-aqua disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-cream"
              >
                Next →
              </button>
            </nav>
          )}
        </div>
      )}
    </div>
  );
}
