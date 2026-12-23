"use client";

import { useCallback, useState } from "react";
import { EmailIcon } from "@/components/ui/icons";
import {
  ContactModal,
  ContactValueRow,
} from "@/components/ui/contact-modal";
import {
  useCopyToClipboard,
  useEscapeToClose,
} from "@/components/ui/use-contact-dialog";

const EMAIL = "raphael.valdez.e@gmail.com";

export function EmailButton({ className = "" }: { className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);
  const { copied, copy } = useCopyToClipboard(EMAIL);
  useEscapeToClose(isOpen, close);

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

      <ContactModal
        isOpen={isOpen}
        onClose={close}
        labelledBy="email-modal-title"
        title="Email Contact"
        icon={<EmailIcon className="h-5 w-5" />}
      >
        <p className="relative mt-5 text-sm leading-relaxed text-mist">
          Reach out directly using the address below, or open your mail client.
        </p>

        <ContactValueRow
          value={EMAIL}
          copied={copied}
          onCopy={copy}
          valueClassName="text-[13px] sm:text-[15px]"
        />

        <div className="relative mt-5 flex flex-col gap-2.5 sm:flex-row">
          <a
            href={`mailto:${EMAIL}`}
            className="flex-1 rounded-full bg-aqua px-4 py-2.5 text-center text-sm font-semibold text-void transition-colors hover:bg-aqua-bright"
          >
            Send Email
          </a>
          <button
            type="button"
            onClick={close}
            className="cursor-pointer rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:border-white/20 hover:bg-white/[0.07]"
          >
            Close
          </button>
        </div>
      </ContactModal>
    </>
  );
}
