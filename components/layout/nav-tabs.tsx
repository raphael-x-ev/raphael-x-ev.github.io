"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";
import {
  BuildLogIcon,
  CareerIcon,
  HomeIcon,
  ProjectsIcon,
} from "@/components/ui/icons";

const ICONS = {
  home: HomeIcon,
  career: CareerIcon,
  projects: ProjectsIcon,
  "build-log": BuildLogIcon,
} as const;

/**
 * Instrument-pill navigation: circular icon buttons on small screens,
 * expanding to labelled capsules from md upward.
 */
export function NavTabs() {
  const pathname = usePathname();
  const current = pathname.replace(/\/+$/, "") || "/";

  return (
    <nav aria-label="Main Navigation" className="w-fit">
      <ul className="flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.025] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        {nav.map((item) => {
          const Icon = ICONS[item.icon];
          const isActive =
            item.href === "/"
              ? current === "/"
              : current === item.href || current.startsWith(`${item.href}/`);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                title={item.label}
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                className={`flex h-9 w-9 items-center justify-center gap-2 rounded-full font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ease-out md:w-auto md:px-3.5 ${
                  isActive
                    ? "bg-aqua text-void shadow-[0_0_22px_rgba(140,234,239,0.28)]"
                    : "text-mist hover:bg-white/[0.06] hover:text-cream active:scale-95"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="sr-only md:not-sr-only">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
