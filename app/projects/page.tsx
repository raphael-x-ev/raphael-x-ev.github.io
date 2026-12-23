import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/projects";

function OrbitGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 48 48"
      fill="none"
    >
      <circle cx="24" cy="24" r="7" fill="currentColor" fillOpacity="0.35" />
      <circle cx="24" cy="24" r="15" stroke="currentColor" strokeWidth="1.5" />
      <ellipse
        cx="24"
        cy="24"
        rx="22"
        ry="8"
        stroke="currentColor"
        strokeWidth="1.5"
        transform="rotate(-28 24 24)"
      />
      <circle cx="42" cy="13" r="2" fill="currentColor" />
    </svg>
  );
}

export default function ProjectsPage() {
  return (
    <div className="flex flex-col gap-10 py-4 sm:py-8">
      <header className="flex flex-col gap-4 border-b border-white/10 pb-7">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-aqua">
          05 / Payloads
        </p>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading>Projects</SectionHeading>
          <p className="max-w-sm text-sm leading-relaxed text-mist">
            Selected builds and experiments — from product sites to a
            point-of-sale system.
          </p>
        </div>
      </header>

      <ul className="grid gap-4 sm:grid-cols-2">
        {projects.map((project, index) => {
          const href = project.href ?? project.repo;

          return (
            <li
              key={project.slug}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-aqua/30 hover:bg-white/[0.035]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-ultramarine/25 blur-3xl transition-colors duration-500 group-hover:bg-aqua/10"
              />

              <div className="relative flex items-start justify-between gap-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-aqua/90">
                  PRJ—{String(index + 1).padStart(2, "0")}
                </span>
                <OrbitGlyph className="h-10 w-10 shrink-0 text-white/15 transition-colors duration-300 group-hover:text-aqua/70" />
              </div>

              <h3 className="relative mt-8 font-display text-3xl uppercase leading-[0.95] text-cream sm:text-[2rem]">
                {project.title}
              </h3>
              <p className="relative mt-3 text-sm leading-relaxed text-mist">
                {project.description}
              </p>

              <div className="relative mt-6 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="relative mt-6 flex flex-1 flex-col justify-end">
                {href && (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} on GitHub`}
                    className="flex items-center justify-between border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-aqua transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-cream"
                  >
                    <span>View project</span>
                    <span
                      aria-hidden="true"
                      className="text-base leading-none transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
