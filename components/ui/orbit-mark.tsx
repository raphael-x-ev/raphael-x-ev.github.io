export function OrbitMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative grid shrink-0 place-items-center rounded-full border border-white/15 bg-white/[0.03] ${className}`}
    >
      <span className="h-[20%] w-[20%] rounded-full bg-aqua shadow-[0_0_14px_rgba(140,234,239,0.9)]" />
      <span className="absolute left-1/2 top-1/2 h-[36%] w-[82%] -translate-x-1/2 -translate-y-1/2 -rotate-[28deg] rounded-[50%] border border-aqua/45" />
    </span>
  );
}
