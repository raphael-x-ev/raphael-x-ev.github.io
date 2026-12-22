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

  const statusDot = error ? "bg-red-500" : loading ? "bg-orange-500" : "bg-emerald-500";
  const statusText = error ? "Failed to load" : loading ? "Loading logs..." : "Live from GitHub";
  const statusTextColor = error ? "text-red-400" : loading ? "text-orange-400" : "text-emerald-400";

  return (
    <div className="flex flex-col gap-8 py-8">
      <div className="flex items-center justify-between">
        <SectionHeading>Build Log</SectionHeading>
        <div className="flex items-center gap-2.5 rounded-full bg-space-indigo-200 px-3 py-1 border border-space-indigo-300">
          <span className="relative flex h-2.5 w-2.5">
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full ${statusDot} opacity-75`}
            />
            <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${statusDot}`} />
          </span>
          <span className={`text-xs font-medium ${statusTextColor}`}>
            {statusText}
          </span>
        </div>
      </div>
      <p className="text-lilac-ash-900 leading-relaxed">
        Recent AI work logs fetched live directly from the <code className="text-almond-silk">work-log</code> GitHub repository.
      </p>

      {error ? (
        <div className="flex flex-col gap-4 rounded-xl border border-red-500/40 bg-red-500/10 p-6">
          <p className="text-sm font-medium text-red-400">{error}</p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setError(null);
              setAttempt((n) => n + 1);
            }}
            className="w-fit cursor-pointer rounded-lg border border-red-500/40 bg-red-500/15 px-4 py-2 text-sm font-semibold text-red-300 transition-[background-color,box-shadow,transform,color] duration-300 ease-out shadow-[3px_3px_0_0_rgba(127,29,29,0.55)] hover:bg-red-500/25 active:translate-x-[1px] active:translate-y-[2px] active:shadow-none"
          >
            Try again
          </button>
        </div>
      ) : loading ? (
        <div className="flex flex-col gap-6">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex flex-col gap-3 rounded-xl border border-space-indigo-300 bg-space-indigo-200/40 p-5"
            >
              <div className="flex items-baseline justify-between gap-2 border-b border-space-indigo-300/60 pb-2">
                <div className="h-5 w-1/2 animate-pulse rounded bg-space-indigo-300/80" />
                <div
                  className="h-4 w-20 animate-pulse rounded bg-space-indigo-300/80"
                  style={{ animationDelay: "150ms" }}
                />
              </div>
              <div className="flex gap-2 pt-1">
                <div
                  className="h-5 w-16 animate-pulse rounded bg-space-indigo-300/60"
                  style={{ animationDelay: "300ms" }}
                />
                <div
                  className="h-5 w-20 animate-pulse rounded bg-space-indigo-300/60"
                  style={{ animationDelay: "450ms" }}
                />
              </div>
              <div className="space-y-2 pt-2">
                <div
                  className="h-4 w-full animate-pulse rounded bg-space-indigo-300/60"
                  style={{ animationDelay: "600ms" }}
                />
                <div
                  className="h-4 w-3/4 animate-pulse rounded bg-space-indigo-300/60"
                  style={{ animationDelay: "750ms" }}
                />
              </div>
            </div>
          ))}
        </div>
      ) : logs.length === 0 ? (
        <div className="rounded-xl border border-space-indigo-300 bg-space-indigo-200/40 p-6 text-lilac-ash-900">
          No work log entries found in the GitHub repository.
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {pageLogs.map((log) => (
            <BuildLogCard key={log.date} log={log} />
          ))}
          {totalPages > 1 && (
            <nav
              aria-label="Build log pagination"
              className="flex items-center justify-center gap-3 pt-2"
            >
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="cursor-pointer rounded-lg border border-space-indigo-400 bg-space-indigo-300 px-4 py-2 text-sm font-semibold text-parchment transition-[background-color,box-shadow,transform] duration-300 ease-out shadow-[3px_3px_0_0_var(--color-space-indigo-600)] hover:bg-dusty-grape active:translate-x-[1px] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-space-indigo-300"
              >
                Prev
              </button>
              <span className="text-sm text-lilac-ash-900">
                Page {page} of {totalPages}
              </span>
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="cursor-pointer rounded-lg border border-space-indigo-400 bg-space-indigo-300 px-4 py-2 text-sm font-semibold text-parchment transition-[background-color,box-shadow,transform] duration-300 ease-out shadow-[3px_3px_0_0_var(--color-space-indigo-600)] hover:bg-dusty-grape active:translate-x-[1px] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-space-indigo-300"
              >
                Next
              </button>
            </nav>
          )}
        </div>
      )}
    </div>
  );
}
