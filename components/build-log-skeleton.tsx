export function BuildLogSkeleton() {
  return (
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
  );
}
