import { SectionHeading } from "@/components/ui/section-heading";

const STEPS = [
  {
    index: "01",
    label: "Spec-driven",
    title: "Plan before code",
    body: "Turn tickets and requirements into clear specs, acceptance criteria, and task plans before anything is generated.",
  },
  {
    index: "02",
    label: "MCP-connected",
    title: "Give AI real context",
    body: "Claude Code linked through MCP servers to Jira, Confluence, GitLab, Figma, Slack, Grafana, and SonarQube.",
  },
  {
    index: "03",
    label: "Automated QA",
    title: "Verify every change",
    body: "Automate repeatable tasks, run SonarQube analysis, and profile UI performance. AI accelerates; engineering judgment ships.",
  },
];

export function AiWorkflow() {
  return (
    <section className="flex flex-col gap-5 pb-12 sm:pb-16">
      <div className="flex flex-col gap-5 border-b border-white/10 pb-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="shrink-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-aqua">
            02 / AI Flight Plan
          </p>
          <SectionHeading className="mt-3 max-w-3xl">
            AI Driven Development
          </SectionHeading>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-mist lg:pb-1.5">
          A workflow, not autocomplete. I use AI to move from spec to verified
          change faster across the full stack — while architecture, quality, and
          final judgment stay human.
        </p>
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        {STEPS.map((step) => (
          <div
            key={step.index}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-aqua/25 hover:bg-white/[0.035] sm:p-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-ultramarine/20 blur-3xl transition-colors duration-500 group-hover:bg-aqua/10"
            />

            <div className="relative flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.24em]">
              <span className="text-mist/60">Phase {step.index}</span>
              <span className="text-aqua/80">{step.label}</span>
            </div>

            <h3 className="relative mt-8 text-xl font-semibold leading-snug text-cream">
              {step.title}
            </h3>
            <p className="relative mt-3 text-sm leading-relaxed text-mist">
              {step.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
