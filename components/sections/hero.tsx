import Link from "next/link";
import { Horizon } from "@/components/ui/horizon";
import { Starfield } from "@/components/ui/starfield";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-[1.75rem] border border-white/10 bg-noctilucent-900 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.02)] sm:rounded-[2rem]">
      <Starfield className="pointer-events-none absolute inset-x-0 top-0 h-[64%] w-full opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-ultramarine/25 blur-[100px]"
      />

      <div className="relative z-10 px-6 pt-6 sm:px-10 sm:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-white/10 pb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-mist">
          <span>Portfolio / Vol. 02</span>
          <span className="hidden text-mist/70 sm:inline">Space Age Edition</span>
          <span className="flex items-center gap-2 text-aqua">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-aqua shadow-[0_0_10px_rgba(140,234,239,0.9)]" />
            </span>
            Available for opportunities
          </span>
        </div>

        <div className="pt-8 sm:pt-11">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.3em] text-aqua/90 sm:text-[11px]">
            <span className="whitespace-nowrap">
              Software Engineer <span className="mx-1 text-mist/60">/</span>
            </span>
            <span className="whitespace-nowrap">
              AI Driven Development <span className="mx-1 text-mist/60">/</span>
            </span>
            <span className="whitespace-nowrap">Full Stack Development</span>
          </p>
          <h1 className="mt-4 font-display text-[clamp(3.2rem,17vw,10.75rem)] uppercase leading-[0.82] tracking-[-0.015em] text-cream">
            Raphael E.
            <br />
            Valdez
          </h1>
        </div>
      </div>

      <Horizon className="pointer-events-none relative z-10 -mt-3 h-[150px] w-full sm:-mt-6 sm:h-[220px]" />

      <div className="relative z-10 px-6 pb-8 sm:px-10 sm:pb-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_240px] lg:items-end lg:gap-12">
          <div>
            <p className="max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg">
              {site.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-full bg-aqua px-5 py-2.5 text-sm font-semibold text-void shadow-[0_0_30px_rgba(140,234,239,0.22)] transition-all duration-300 hover:bg-aqua-bright hover:shadow-[0_0_38px_rgba(140,234,239,0.35)]"
              >
                Explore Projects
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </Link>
              <Link
                href="/career"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-cream transition-colors duration-300 hover:border-aqua/40 hover:bg-white/[0.07] hover:text-aqua"
              >
                View Career
              </Link>
              <a
                href="/resume.pdf"
                download="Raphael_Valdez_Resume.pdf"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-mist transition-colors duration-300 hover:border-white/20 hover:text-cream sm:w-auto"
              >
                Download Resume
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="hidden border-l border-white/10 pl-5 font-mono text-[10px] uppercase leading-[1.9] tracking-[0.2em] text-mist lg:block">
            <p className="text-aqua">Noctilucent / AI</p>
            <p>
              Human-led.
              <br />
              AI-accelerated.
              <br />
              Shipped above the noise.
            </p>
            <p className="mt-3 text-mist/50">In orbit since 2017</p>
          </div>
        </div>
      </div>
    </section>
  );
}
