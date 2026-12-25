import { site } from "@/lib/site";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { WhatsappButton } from "@/components/ui/whatsapp-modal";
import { EmailButton } from "@/components/ui/email-modal";
import { MessageButton } from "@/components/ui/message-modal";

const channelClass =
  "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-cream transition-all duration-300 hover:border-aqua/40 hover:bg-aqua/10 hover:text-aqua";

export function ContactChannel() {
  return (
    <section className="pb-8">
      <div className="relative isolate overflow-hidden rounded-[1.75rem] border border-white/10 bg-noctilucent-950 p-6 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-ultramarine/35 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 left-1/3 h-56 w-56 rounded-full bg-aqua/10 blur-[90px]"
        />

        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-aqua">
              03 / Open Channel
            </p>
            <h2 className="mt-4 font-display text-4xl uppercase leading-[0.92] text-cream sm:text-5xl">
              Let&apos;s build
              <br />
              something
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-mist sm:text-base">
              Open to new opportunities and interesting collaborations. If
              you&apos;re building with AI or need a full-stack partner, even
              better. Pick a channel — the signal is strong.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className={channelClass}
              aria-label="GitHub Profile"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={channelClass}
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <WhatsappButton className={channelClass} />
            <EmailButton className={channelClass} />
            <MessageButton className={channelClass} />
          </div>
        </div>
      </div>
    </section>
  );
}
