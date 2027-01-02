import type { Metadata } from "next";
import Link from "next/link";

import { SectionHeading } from "@/components/ui/section-heading";
import { certifications } from "@/data/certifications";
import { experience } from "@/data/experience";

export const metadata: Metadata = {
  title: "Career",
  description:
    "Work experience, certifications and career timeline of Raphael E. Valdez — front-end engineering with React and TypeScript, now focused on AI Driven Development and full-stack development.",
};

export default function CareerPage() {
  return (
    <div className="flex flex-col gap-10 py-4 sm:py-8">
      <header className="flex flex-col gap-4 border-b border-white/10 pb-7">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-aqua">
          05 / Flight Record
        </p>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading>Career</SectionHeading>
          <p className="max-w-sm text-sm leading-relaxed text-mist">
            Teams, products, and the evolving way I build — now centered on AI
            Driven Development / Full Stack Development.
          </p>
        </div>
      </header>

      <ol className="flex flex-col gap-5">
        {experience.map((job, index) => {
          const isLast = index === experience.length - 1;

          return (
            <li
              key={`${job.company}-${job.start}`}
              className="relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 sm:gap-6"
            >
              <div className="relative flex justify-center">
                <span className="relative z-10 mt-6 grid h-10 w-10 place-items-center rounded-full border border-aqua/35 bg-noctilucent-900 font-mono text-[10px] text-aqua shadow-[0_0_24px_rgba(140,234,239,0.12)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-[-1.25rem] left-1/2 top-[4.5rem] w-px -translate-x-1/2 bg-gradient-to-b from-aqua/35 via-white/10 to-white/[0.03]"
                  />
                )}
              </div>

              <article className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:border-aqua/25 hover:bg-white/[0.035] sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold leading-snug text-cream sm:text-xl">
                      {job.role}
                    </h3>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-aqua">
                      {job.company}
                    </p>
                  </div>
                  <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mist">
                    {job.start} — {job.end ?? "Present"}
                  </span>
                </div>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-mist marker:text-aqua sm:text-[15px]">
                  {job.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </article>
            </li>
          );
        })}
      </ol>

      <section
        aria-labelledby="certifications-heading"
        className="flex flex-col gap-5"
      >
        <div className="flex flex-col gap-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-aqua">
            Credentials
          </p>
          <h2
            id="certifications-heading"
            className="font-display text-4xl uppercase leading-[0.9] tracking-[-0.01em] text-cream sm:text-5xl"
          >
            Certifications
          </h2>
        </div>

        <ul className="flex flex-col gap-4">
          {certifications.map((certification) => (
            <li key={certification.url}>
              <article className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition-all duration-300 hover:border-aqua/25 hover:bg-white/[0.035] sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-lg font-semibold leading-snug text-cream sm:text-xl">
                    {certification.title}
                  </h3>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-aqua">
                    {certification.issuer}
                    {certification.duration
                      ? ` · ${certification.duration}`
                      : ""}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={certification.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 rounded-full border border-aqua/35 bg-aqua/[0.08] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-aqua transition-colors hover:border-aqua/60 hover:bg-aqua/[0.16] hover:text-cream"
                  >
                    View certificate
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <Link
        href="/"
        className="inline-flex w-fit items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-aqua transition-colors hover:text-cream"
      >
        <span aria-hidden="true">←</span> Return to base
      </Link>
    </div>
  );
}
