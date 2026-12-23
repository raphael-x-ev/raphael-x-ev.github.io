"use client";

import { useState } from "react";
import { WorkLogEntry } from "@/lib/github-logs";

export function BuildLogCard({ log }: { log: WorkLogEntry }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const lines = log.content.split("\n");
  const previewLines = lines.slice(0, 3).join("\n");
  const hasMore = lines.length > 3;

  const toggle = () => setIsExpanded((value) => !value);

  return (
    <article
      onClick={toggle}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      }}
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      className="group cursor-pointer rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:border-aqua/25 hover:bg-white/[0.035] focus-visible:border-aqua/50 sm:p-6"
    >
      <div className="flex flex-col gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <h3 className="flex items-start gap-3 text-base font-semibold text-cream sm:text-lg">
          <span
            aria-hidden="true"
            className="mt-1 shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-aqua/80"
          >
            LOG
          </span>
          <span>{log.title}</span>
        </h3>
        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
          {log.date}
        </span>
      </div>

      {log.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {log.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/70"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 whitespace-pre-line text-sm leading-relaxed text-mist">
        {isExpanded ? log.content : previewLines}
        {!isExpanded && hasMore && "..."}
      </div>

      {hasMore && (
        <span className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-aqua transition-colors group-hover:text-cream">
          {isExpanded ? "Show less ↑" : "Show more ↓"}
        </span>
      )}
    </article>
  );
}
