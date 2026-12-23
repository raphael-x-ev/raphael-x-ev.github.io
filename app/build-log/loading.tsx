import { BuildLogSkeleton } from "@/components/build-log-skeleton";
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

      <BuildLogSkeleton />
    </div>
  );
}
