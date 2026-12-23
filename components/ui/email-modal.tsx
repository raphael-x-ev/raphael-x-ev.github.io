"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { EmailIcon } from "@/components/ui/icons";

const EMAIL = "raphael.valdez.e@gmail.com";

export function EmailButton({ className = "" }: { className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const modalContent = isOpen ? (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 cursor-default bg-void/80 backdrop-blur-md"
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="email-modal-title"
          className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-noctilucent-850 p-6 text-cream shadow-[0_30px_90px_-20px_rgba(0,0,0,0.95)] sm:p-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-aqua/80 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-ultramarine/25 blur-3xl"
          />

          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-aqua/25 bg-aqua/10 text-aqua">
                <EmailIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-aqua/80">
                  Open channel
                </p>
                <h3
                  id="email-modal-title"
                  className="mt-1 text-lg font-semibold text-cream"
                >
                  Email Contact
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/[0.03] text-sm text-mist transition-colors hover:border-white/25 hover:text-cream"
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>

          <p className="relative mt-5 text-sm leading-relaxed text-mist">
            Reach out directly using the address below, or open your mail client.
          </p>

          <div className="relative mt-5 flex flex-col gap-3 rounded-2xl border border-white/10 bg-void/60 p-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="break-all font-mono text-[13px] leading-relaxed text-aqua sm:text-[15px]">
              {EMAIL}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="w-fit shrink-0 cursor-pointer self-start rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cream transition-colors hover:border-aqua/40 hover:text-aqua sm:self-auto"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="relative mt-5 flex flex-col gap-2.5 sm:flex-row">
            <a
              href={`mailto:${EMAIL}`}
              className="flex-1 rounded-full bg-aqua px-4 py-2.5 text-center text-sm font-semibold text-void transition-colors hover:bg-aqua-bright"
            >
              Send Email
            </a>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="cursor-pointer rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:border-white/20 hover:bg-white/[0.07]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    ) : null;

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`cursor-pointer ${className}`}
        type="button"
      >
        <EmailIcon className="h-4 w-4" />
        <span>Email</span>
      </button>

      {modalContent ? createPortal(modalContent, document.body) : null}
    </>
  );
}
