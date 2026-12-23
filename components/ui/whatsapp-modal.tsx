"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { MessagingIcon } from "@/components/ui/icons";

const PHONE = "+63 960 580 5215";
const RAW_PHONE = "639605805215";

export function WhatsappButton({ className = "" }: { className?: string }) {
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
      await navigator.clipboard.writeText(PHONE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const viberLink = `viber://chat?number=%2B${RAW_PHONE}`;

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
          aria-labelledby="whatsapp-modal-title"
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
                <MessagingIcon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-aqua/80">
                  Open channel
                </p>
                <h3
                  id="whatsapp-modal-title"
                  className="mt-1 text-lg font-semibold text-cream"
                >
                  WhatsApp / Viber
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
            Connect on WhatsApp or Viber using the number below, or open a direct
            chat.
          </p>

          <div className="relative mt-5 flex flex-col gap-3 rounded-2xl border border-white/10 bg-void/60 p-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="break-all font-mono text-base leading-relaxed text-aqua sm:text-lg">
              {PHONE}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="w-fit shrink-0 cursor-pointer self-start rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cream transition-colors hover:border-aqua/40 hover:text-aqua sm:self-auto"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="relative mt-5 grid gap-2.5 sm:grid-cols-3">
            <a
              href={`https://wa.me/${RAW_PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-aqua px-4 py-2.5 text-center text-sm font-semibold text-void transition-colors hover:bg-aqua-bright"
            >
              WhatsApp
            </a>
            <a
              href={viberLink}
              className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-center text-sm font-semibold text-cream transition-colors hover:border-aqua/35 hover:text-aqua"
            >
              Viber
            </a>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="cursor-pointer rounded-full border border-white/10 bg-transparent px-4 py-2.5 text-sm font-semibold text-mist transition-colors hover:border-white/20 hover:text-cream"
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
        <MessagingIcon className="h-4 w-4" />
        <span>WhatsApp / Viber</span>
      </button>

      {modalContent ? createPortal(modalContent, document.body) : null}
    </>
  );
}
