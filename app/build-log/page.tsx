"use client";

import { useState, useEffect } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { BuildLogCard } from "@/components/build-log-card";
import { fetchWorkLogs, type WorkLogEntry } from "@/lib/github-logs";

const PAGE_SIZE = 10;

export default function BuildLogPage() {
  const [logs, setLogs] = useState<WorkLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchWorkLogs()
      .then((fetchedLogs) => {
        setLogs(fetchedLogs);
        setPage(1);
      })
      .catch((err) => {
        console.error("Failed to fetch work logs:", err);
        setError("Failed to fetch work logs from GitHub. Please try again later.");
      })
      .finally(() => setLoading(false));
  }, [attempt]);

  const totalPages = Math.max(1, Math.ceil(logs.length / PAGE_SIZE));
  const pageLogs = logs.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const statusDot = error ? "bg-rose-400" : loading ? "bg-amber-300" : "bg-aqua";
  const statusText = error
    ? "Failed to load"
    : loading
      ? "Loading logs..."
      : "Live from GitHub";
  const statusTextColor = error
    ? "text-rose-300"
    : loading
      ? "text-amber-200"
      : "text-aqua";

  return (
    <div className="flex flex-col gap-8 py-4 sm:py-8">
      <header className="flex flex-col gap-5 border-b border-white/10 pb-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-aqua">
          06 / Transmissions
        </p>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionHeading>Build Log</SectionHeading>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist sm:text-base">
              Recent AI Driven Development work logs, fetched live directly from
              the{" "}
              <code className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[0.85em] text-aqua">
                work-log
              </code>{" "}
              GitHub repository.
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
              setLoading(true);
              setError(null);
              setAttempt((n) => n + 1);
            }}
            className="w-fit cursor-pointer rounded-full border border-rose-300/30 bg-rose-400/10 px-4 py-2 text-sm font-semibold text-rose-200 transition-colors hover:bg-rose-400/20"
          >
            Try again
          </button>
        </div>
      ) : loading ? (
        <div className="flex flex-col gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="h-5 w-1/2 animate-pulse rounded-full bg-white/[0.07]" />
                <div
                  className="h-4 w-20 animate-pulse rounded-full bg-white/[0.05]"
                  style={{ animationDelay: "150ms" }}
                />
              </div>
              <div className="flex gap-2">
                <div
                  className="h-5 w-16 animate-pulse rounded-full bg-white/[0.05]"
                  style={{ animationDelay: "300ms" }}
                />
                <div
                  className="h-5 w-20 animate-pulse rounded-full bg-white/[0.05]"
                  style={{ animationDelay: "450ms" }}
                />
              </div>
              <div className="space-y-2.5">
                <div
                  className="h-3.5 w-full animate-pulse rounded-full bg-white/[0.05]"
                  style={{ animationDelay: "600ms" }}
                />
                <div
                  className="h-3.5 w-3/4 animate-pulse rounded-full bg-white/[0.05]"
                  style={{ animationDelay: "750ms" }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : logs.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-mist">
          No work log entries found in the GitHub repository.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {pageLogs.map((log) => (
            <BuildLogCard key={log.date} log={log} />
          ))}
          {totalPages > 1 && (
            <nav
              aria-label="Build log pagination"
              className="flex items-center justify-center gap-4 pt-4"
            >
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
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
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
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
