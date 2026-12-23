import { SectionHeading } from "@/components/ui/section-heading";

const STATS = [
  { index: "01", label: "Focus", value: "AI Driven Development / Full Stack Development" },
  {
    index: "02",
    label: "Stack",
    value: "React, Next.js, TypeScript, Claude\u00A0Code",
  },
  { index: "03", label: "Location", value: "Remote / Global" },
];

export function MissionProfile() {
  return (
    <section className="flex flex-col gap-5 py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-aqua">
            01 / Telemetry
          </p>
          <SectionHeading className="mt-3">Mission profile</SectionHeading>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-mist/70">
          System status: <span className="text-aqua">Nominal</span>
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-aqua/25 hover:bg-white/[0.035]"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-mist/60">
              <span>{stat.index}</span>
              <span
                aria-hidden="true"
                className="text-aqua/50 transition-colors group-hover:text-aqua"
              >
                +
              </span>
            </div>
            <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.24em] text-aqua/90">
              {stat.label}
            </p>
            <p className="mt-2 text-lg font-semibold leading-snug text-cream">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
