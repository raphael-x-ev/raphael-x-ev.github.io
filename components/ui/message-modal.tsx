"use client";

import { useCallback, useState, type FormEvent } from "react";
import { SendIcon } from "@/components/ui/icons";
import { ContactModal } from "@/components/ui/contact-modal";
import { useEscapeToClose } from "@/components/ui/use-contact-dialog";
import { site } from "@/lib/site";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
const FALLBACK_EMAIL = "raphael.valdez.e@gmail.com";

type Status = "idle" | "submitting" | "success" | "error";

const fieldClass =
  "w-full rounded-xl border border-white/10 bg-void/60 px-4 py-2.5 text-sm text-cream placeholder:text-slate-blue transition-colors focus:border-aqua/50 focus:outline-none";

export function MessageButton({
  className = "",
  variant = "channel",
}: {
  className?: string;
  variant?: "channel" | "icon";
}) {
  const isIcon = variant === "icon";
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const close = useCallback(() => {
    setIsOpen(false);
    setStatus("idle");
    setErrorMessage("");
  }, []);
  useEscapeToClose(isOpen, close);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!ACCESS_KEY) {
      setStatus("error");
      setErrorMessage(
        "The message service isn't configured yet. Please email me directly instead.",
      );
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio message from ${name}`,
          from_name: name,
          replyto: email,
          name,
          email,
          message,
          botcheck: String(formData.get("botcheck") ?? ""),
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (!response.ok || !data?.success) {
        throw new Error(data?.message || "Failed to send message.");
      }

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error && error.message
          ? error.message
          : "Something went wrong. Please try again or email me directly.",
      );
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        type="button"
        title="Message Me"
        aria-label={isIcon ? "Message Me" : undefined}
        className={
          isIcon
            ? `relative grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full border border-aqua/30 bg-aqua/10 text-aqua shadow-[0_0_22px_rgba(140,234,239,0.16)] transition-all duration-300 hover:bg-aqua hover:text-void active:scale-95 ${className}`
            : `cursor-pointer ${className}`
        }
      >
        <SendIcon className="h-4 w-4" />
        {isIcon ? (
          <>
            <span className="sr-only">Message Me</span>
            <span
              aria-hidden="true"
              className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full border-2 border-noctilucent-900 bg-aqua"
            />
          </>
        ) : (
          <span>Message Me</span>
        )}
      </button>

      <ContactModal
        isOpen={isOpen}
        onClose={close}
        labelledBy="message-modal-title"
        title="Message Me"
        icon={<SendIcon className="h-5 w-5" />}
      >
        {status === "success" ? (
          <div className="relative mt-5">
            <p className="text-sm leading-relaxed text-mist">
              Thanks for reaching out! Your message was sent — I&apos;ll get
              back to you as soon as I can.
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-5 w-full cursor-pointer rounded-full bg-aqua px-4 py-2.5 text-sm font-semibold text-void transition-colors hover:bg-aqua-bright"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="relative mt-5 space-y-3.5">
            <p className="text-sm leading-relaxed text-mist">
              Fill in the form and I&apos;ll receive it by email.
            </p>

            <div>
              <label
                htmlFor="message-name"
                className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-mist"
              >
                Name
              </label>
              <input
                id="message-name"
                name="name"
                type="text"
                required
                maxLength={100}
                autoComplete="name"
                placeholder="Your name"
                className={fieldClass}
              />
            </div>

            <div>
              <label
                htmlFor="message-email"
                className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-mist"
              >
                Email
              </label>
              <input
                id="message-email"
                name="email"
                type="email"
                required
                maxLength={200}
                autoComplete="email"
                placeholder="you@example.com"
                className={fieldClass}
              />
            </div>

            <div>
              <label
                htmlFor="message-body"
                className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-mist"
              >
                Message
              </label>
              <textarea
                id="message-body"
                name="message"
                required
                rows={4}
                maxLength={5000}
                placeholder="Tell me about your project or opportunity..."
                className={`${fieldClass} resize-y`}
              />
            </div>

            {/* Honeypot field for spam bots */}
            <input
              type="text"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            {status === "error" && (
              <p
                role="alert"
                className="rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-2.5 text-sm text-red-200"
              >
                {errorMessage}{" "}
                <a
                  href={site.links.email}
                  className="underline underline-offset-2 hover:text-cream"
                >
                  {FALLBACK_EMAIL}
                </a>
              </p>
            )}

            <div className="flex flex-col gap-2.5 pt-1 sm:flex-row">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="flex-1 cursor-pointer rounded-full bg-aqua px-4 py-2.5 text-sm font-semibold text-void transition-colors hover:bg-aqua-bright disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>
              <button
                type="button"
                onClick={close}
                className="cursor-pointer rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:border-white/20 hover:bg-white/[0.07]"
              >
                Close
              </button>
            </div>
          </form>
        )}
      </ContactModal>
    </>
  );
}
