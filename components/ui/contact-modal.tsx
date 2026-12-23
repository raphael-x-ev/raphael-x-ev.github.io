"use client";

import type { ReactNode } from "react";
import { createPortal } from "react-dom";

type ContactModalProps = {
  isOpen: boolean;
  onClose: () => void;
  labelledBy: string;
  title: string;
  icon: ReactNode;
  children: ReactNode;
};

export function ContactModal({
  isOpen,
  onClose,
  labelledBy,
  title,
  icon,
  children,
}: ContactModalProps) {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      <button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-void/80 backdrop-blur-md"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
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
              {icon}
            </div>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-aqua/80">
                Open channel
              </p>
              <h3
                id={labelledBy}
                className="mt-1 text-lg font-semibold text-cream"
              >
                {title}
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/[0.03] text-sm text-mist transition-colors hover:border-white/25 hover:text-cream"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {children}
      </div>
    </div>,
    document.body,
  );
}

type ContactValueRowProps = {
  value: string;
  copied: boolean;
  onCopy: () => void;
  valueClassName?: string;
};

export function ContactValueRow({
  value,
  copied,
  onCopy,
  valueClassName = "",
}: ContactValueRowProps) {
  return (
    <div className="relative mt-5 flex flex-col gap-3 rounded-2xl border border-white/10 bg-void/60 p-4 sm:flex-row sm:items-center sm:justify-between">
      <span
        className={`break-all font-mono leading-relaxed text-aqua ${valueClassName}`}
      >
        {value}
      </span>
      <button
        type="button"
        onClick={onCopy}
        className="w-fit shrink-0 cursor-pointer self-start rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cream transition-colors hover:border-aqua/40 hover:text-aqua sm:self-auto"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
