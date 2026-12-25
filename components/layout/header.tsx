import Link from "next/link";
import { NavTabs } from "@/components/layout/nav-tabs";
import { OrbitMark } from "@/components/ui/orbit-mark";
import { MessageButton } from "@/components/ui/message-modal";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-noctilucent-900/75 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3"
          aria-label={`${site.name} — home`}
        >
          <OrbitMark className="h-10 w-10 transition-colors duration-300 group-hover:border-aqua/50" />
          <span className="hidden min-w-0 flex-col sm:flex">
            <span className="truncate font-display text-lg uppercase leading-none tracking-[0.05em] text-cream">
              {site.name}
            </span>
            <span className="mt-1 truncate font-mono text-[9px] uppercase tracking-[0.24em] text-mist">
              Software Developer
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <NavTabs />
          <MessageButton variant="icon" />
        </div>
      </div>
    </header>
  );
}
