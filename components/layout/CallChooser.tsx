"use client";
// Site-wide "Call" button. Speedy has no single call number: each outlet pair has its
// own line, so this opens a small dialog to pick the outlet to call.
// Customer service is listed last and can be called or messaged on WhatsApp.
import { useId, useRef, type ReactNode } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import type { CallLine } from "@/lib/types";
import { htmlLang, tr } from "@/lib/ui-text";
import { useLang } from "@/lib/ui-text/use-lang";

type Props = {
  lines: CallLine[];
  support: { display: string; url: string };
  className?: string;
  children: ReactNode; // trigger content, e.g. <><Phone/> Call</>
  "aria-label"?: string;
};

export function CallChooser({ lines, support, className = "", children, ...rest }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const lang = useLang();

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
        lang={htmlLang(lang)}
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
                {tr(lang, "Call an outlet")}
              </h2>
              <p className="mt-1 text-sm text-muted">{tr(lang, "Pick the outlet nearest to you.")}</p>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full hover:bg-brand-soft"
              aria-label={tr(lang, "Close")}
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
            <li className="rounded-2xl border-2 border-brand bg-brand-soft px-4 py-3">
              <p className="font-bold">{tr(lang, "Customer Service")}</p>
              <p className="tabular-nums text-muted">{support.display}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <a
                  href={`tel:+6${support.display.replace(/\D/g, "")}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-sun px-3 font-bold text-brand-ink transition-colors hover:bg-sun-deep"
                >
                  <Phone className="size-5" aria-hidden />
                  {tr(lang, "Call")}
                </a>
                <a
                  href={support.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-3 font-bold text-white transition-colors hover:bg-brand-deep"
                >
                  <MessageCircle className="size-5" aria-hidden />
                  WhatsApp
                </a>
              </div>
            </li>
          </ul>
        </div>
      </dialog>
    </>
  );
}
