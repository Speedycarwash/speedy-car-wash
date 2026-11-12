"use client";
// Site-wide "Call" button. Speedy has no single call number: each outlet pair has its
// own line, so this opens a small dialog to pick the outlet to call.
// WhatsApp (customer service) is separate and stays a direct link elsewhere.
import { useId, useRef, type ReactNode } from "react";
import { Phone, X } from "lucide-react";
import type { CallLine } from "@/lib/types";

type Props = {
  lines: CallLine[];
  className?: string;
  children: ReactNode; // trigger content, e.g. <><Phone/> Call</>
  "aria-label"?: string;
};

export function CallChooser({ lines, className = "", children, ...rest }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        aria-label={rest["aria-label"]}
        onClick={() => ref.current?.showModal()}
      >
        {children}
      </button>
      <dialog
        ref={ref}
        aria-labelledby={titleId}
        className="m-auto w-[min(92vw,26rem)] rounded-(--radius-card) bg-foam p-0 text-brand-ink shadow-lift backdrop:bg-brand-ink/60"
        onClick={(e) => {
          // Close when the backdrop (the dialog element itself) is clicked.
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <div className="p-6">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h2 id={titleId} className="text-3xl">
                Call an outlet
              </h2>
              <p className="mt-1 text-sm text-muted">Pick the outlet nearest to you.</p>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-brand-soft"
              aria-label="Close"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>
          <ul className="space-y-3">
            {lines.map((l) => (
              <li key={l.tel}>
                <a
                  href={l.tel}
                  className="flex min-h-16 items-center gap-4 rounded-2xl border-2 border-brand-line px-4 py-3 transition-colors hover:border-brand hover:bg-brand-soft"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-sun text-brand-ink">
                    <Phone className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-bold">{l.label}</span>
                    <span className="block tabular-nums text-muted">{l.display}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
