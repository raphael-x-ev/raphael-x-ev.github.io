import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { OrbitMark } from "@/components/ui/orbit-mark";
import { WhatsappButton } from "@/components/ui/whatsapp-modal";
import { EmailButton } from "@/components/ui/email-modal";

const linkClass =
  "inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-mist transition-colors hover:text-aqua";

export function Footer() {
  return (
    <footer className="w-full border-t border-white/[0.08] bg-noctilucent-950/50">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-7 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <OrbitMark className="h-8 w-8" />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/75">
              © {new Date().getFullYear()} {site.name}
            </p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-mist/70">
              Built above the clouds
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
            aria-label="GitHub"
          >
            <GithubIcon className="h-4 w-4" />
            <span>GitHub</span>
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="h-4 w-4" />
            <span>LinkedIn</span>
          </a>
          <WhatsappButton className={linkClass} />
          <EmailButton className={linkClass} />
        </div>
      </div>
    </footer>
  );
}
