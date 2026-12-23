"use client";

import { useCallback, useState } from "react";
import { MessagingIcon } from "@/components/ui/icons";
import {
  ContactModal,
  ContactValueRow,
} from "@/components/ui/contact-modal";
import {
  useCopyToClipboard,
  useEscapeToClose,
} from "@/components/ui/use-contact-dialog";

const PHONE = "+63 960 580 5215";
const RAW_PHONE = "639605805215";

export function WhatsappButton({ className = "" }: { className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);
  const { copied, copy } = useCopyToClipboard(PHONE);
  useEscapeToClose(isOpen, close);

  const viberLink = `viber://chat?number=%2B${RAW_PHONE}`;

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

      <ContactModal
        isOpen={isOpen}
        onClose={close}
        labelledBy="whatsapp-modal-title"
        title="WhatsApp / Viber"
        icon={<MessagingIcon className="h-5 w-5" />}
      >
        <p className="relative mt-5 text-sm leading-relaxed text-mist">
          Connect on WhatsApp or Viber using the number below, or open a direct
          chat.
        </p>

        <ContactValueRow
          value={PHONE}
          copied={copied}
          onCopy={copy}
          valueClassName="text-base sm:text-lg"
        />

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
            onClick={close}
            className="cursor-pointer rounded-full border border-white/10 bg-transparent px-4 py-2.5 text-sm font-semibold text-mist transition-colors hover:border-white/20 hover:text-cream"
          >
            Close
          </button>
        </div>
      </ContactModal>
    </>
  );
}
