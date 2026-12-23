import { SectionHeading } from "@/components/ui/section-heading";

export default function BuildLogLoading() {
  return (
    <div className="flex flex-col gap-8 py-4 sm:py-8">
      <div className="flex flex-col gap-5 border-b border-white/10 pb-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-aqua">
          06 / Transmissions
        </p>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionHeading>Build Log</SectionHeading>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist sm:text-base">
              Fetching the latest AI Driven Development logs from GitHub...
            </p>
          </div>
          <div className="flex w-fit shrink-0 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-300" />
            </span>
            <span className="text-amber-200">Loading logs...</span>
          </div>
        </div>
      </div>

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
    </div>
  );
}
