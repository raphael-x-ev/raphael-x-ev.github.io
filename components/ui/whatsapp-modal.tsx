"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { MessagingIcon } from "@/components/ui/icons";

export function WhatsappButton({ className = "" }: { className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const phone = "+63 960 580 5215";
  const rawPhone = "639605805215";

  const handleCopy = () => {
    navigator.clipboard.writeText(phone);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const viberLink = `viber://chat?number=%2B${rawPhone}`;
  const modalContent = isOpen && mounted ? (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-space-indigo-100/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-md rounded-2xl border border-space-indigo-300 bg-space-indigo-200 p-6 shadow-2xl flex flex-col gap-4 text-parchment">
        <div className="flex items-center justify-between border-b border-space-indigo-300 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-space-indigo-300 p-2 text-almond-silk">
              <MessagingIcon className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">WhatsApp / Viber Contact</h3>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="cursor-pointer rounded-lg p-1.5 text-lilac-ash-800 transition-[background-color,box-shadow,transform,color] duration-300 ease-out shadow-[2px_2px_0_0_var(--color-space-indigo-600)] hover:bg-space-indigo-300 hover:text-parchment active:translate-x-[1px] active:translate-y-[2px] active:shadow-none"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <p className="text-sm text-lilac-ash-900 leading-relaxed">
          Connect with me on WhatsApp or Viber using the number below or open a direct chat:
        </p>

        <div className="flex items-center justify-between rounded-xl border border-space-indigo-300 bg-space-indigo-100 p-4 font-mono text-lg text-almond-silk">
          <span>{phone}</span>
          <button
            onClick={handleCopy}
            className="cursor-pointer rounded-lg bg-space-indigo-300 px-3 py-1.5 text-xs font-sans font-semibold text-parchment transition-[background-color,box-shadow,transform] duration-300 ease-out shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),3px_3px_0_0_var(--color-space-indigo-600)] hover:bg-dusty-grape active:translate-x-[1px] active:translate-y-[2px] active:shadow-none"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        <div className="flex gap-3 pt-2">
          <a
            href={`https://wa.me/${rawPhone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-xl bg-almond-silk px-4 py-2.5 text-center text-sm font-semibold text-space-indigo-100 transition-[background-color,box-shadow,transform,color] duration-300 ease-out shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),4px_4px_0_0_var(--color-almond-silk-400)] active:translate-x-[2px] active:translate-y-[3px] active:shadow-none hover:bg-parchment"
          >
            WhatsApp
          </a>
          <a
            href={viberLink}
            className="flex-1 rounded-xl border border-space-indigo-400 bg-space-indigo-300 px-4 py-2.5 text-center text-sm font-semibold text-parchment transition-[background-color,box-shadow,transform,color] duration-300 ease-out shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),4px_4px_0_0_var(--color-space-indigo-600)] active:translate-x-[2px] active:translate-y-[3px] active:shadow-none hover:bg-dusty-grape"
          >
            Viber
          </a>
          <button
            onClick={() => setIsOpen(false)}
            className="cursor-pointer rounded-xl border border-space-indigo-400 bg-space-indigo-300 px-4 py-2.5 text-sm font-semibold text-parchment transition-[background-color,box-shadow,transform,color] duration-300 ease-out shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),4px_4px_0_0_var(--color-space-indigo-600)] active:translate-x-[2px] active:translate-y-[3px] active:shadow-none hover:bg-dusty-grape"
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
        <MessagingIcon className="w-4 h-4" />
        <span>WhatsApp / Viber</span>
      </button>

      {mounted && modalContent ? createPortal(modalContent, document.body) : null}
    </>
  );
}
