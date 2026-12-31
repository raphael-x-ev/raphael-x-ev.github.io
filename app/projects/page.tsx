import type { Metadata } from "next";

import { LoadableImage } from "@/components/ui/loadable-image";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects and experiments by Raphael E. Valdez — React, Next.js, TypeScript, and AI-assisted engineering work.",
};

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
          06 / Payloads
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

          if (project.featured && project.image) {
            return (
              <li
                key={project.slug}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-all duration-300 hover:border-aqua/30 hover:bg-white/[0.035] sm:col-span-2"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-ultramarine/25 blur-3xl transition-colors duration-500 group-hover:bg-aqua/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-32 -right-16 h-64 w-64 rounded-full bg-aqua/[0.07] blur-3xl"
                />

                <div className="relative grid gap-8 p-6 sm:grid-cols-[minmax(0,0.78fr)_minmax(0,1fr)] sm:items-center sm:gap-10 sm:p-8">
                  <figure className="relative mx-auto w-full max-w-[19rem] sm:max-w-[22rem]">
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-noctilucent-950/70 p-2 shadow-[0_36px_70px_-32px_rgba(0,0,0,0.95)] transition-transform duration-500 group-hover:-translate-y-1">
                      <LoadableImage
                        src={project.image.src}
                        width={project.image.width}
                        height={project.image.height}
                        alt={project.image.alt}
                        preload
                        sizes="(min-width: 640px) 22rem, 70vw"
                        frameClassName="relative overflow-hidden rounded-lg bg-noctilucent-850"
                        className="h-auto w-full rounded-lg"
                      />
                    </div>
                    {project.image.caption && (
                      <figcaption className="mt-3 text-center font-mono text-[9px] uppercase tracking-[0.22em] text-mist/80">
                        {project.image.caption}
                      </figcaption>
                    )}
                  </figure>

                  <div className="flex flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-aqua/90">
                        PRJ—{String(index + 1).padStart(2, "0")}
                      </span>
                      <OrbitGlyph className="h-10 w-10 shrink-0 text-white/15 transition-colors duration-300 group-hover:text-aqua/70" />
                    </div>

                    <h3 className="mt-6 font-display text-3xl uppercase leading-[0.95] text-cream sm:text-[2rem] lg:text-[2.15rem] xl:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">
                      {project.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {href && (
                      <div className="mt-8">
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                          className="inline-flex items-center gap-3 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-aqua transition-colors group-hover:text-cream"
                        >
                          <span>View project</span>
                          <span
                            aria-hidden="true"
                            className="text-base leading-none transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          >
                            ↗
                          </span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            );
          }

          const preview = project.image ? (
            <>
              <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-3 py-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#ff5f57]"
                />
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#febc2e]"
                />
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#28c840]"
                />
                {project.image.label && (
                  <span className="ml-2 min-w-0 flex-1 truncate font-mono text-[9px] tracking-[0.06em] text-mist/75">
                    {project.image.label}
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className="shrink-0 text-xs leading-none text-aqua/80 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </div>
              <LoadableImage
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(min-width: 640px) 46vw, 100vw"
                frameClassName="relative aspect-[16/10] overflow-hidden bg-noctilucent-950"
                className="object-cover object-top group-hover:scale-[1.035]"
              />
            </>
          ) : null;

          const previewClass =
            "relative m-3 mb-0 block overflow-hidden rounded-xl border border-white/10 bg-noctilucent-950/70";

          return (
            <li
              key={project.slug}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-aqua/30 hover:bg-white/[0.035]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-ultramarine/25 blur-3xl transition-colors duration-500 group-hover:bg-aqua/10"
              />

              {preview &&
                (href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} project preview`}
                    className={previewClass}
                  >
                    {preview}
                  </a>
                ) : (
                  <div className={previewClass}>{preview}</div>
                ))}

              <div className="relative flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-aqua/90">
                    PRJ—{String(index + 1).padStart(2, "0")}
                  </span>
                  <OrbitGlyph className="h-10 w-10 shrink-0 text-white/15 transition-colors duration-300 group-hover:text-aqua/70" />
                </div>

                <h3 className="mt-6 font-display text-3xl uppercase leading-[0.95] text-cream sm:text-[2rem]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-cream/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-1 flex-col justify-end">
                  {href && (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="flex items-center justify-between border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-aqua transition-colors group-hover:text-cream"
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
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
