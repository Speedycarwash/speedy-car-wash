// Visible question-and-answer list. Plain h3 + p so people and AI engines can read and quote it.
// The FAQ pages add FAQPage schema via faqSchema() in lib/seo.ts (for Bing and AI engines).
import type { ReactNode } from "react";

export type QAItem = { q: string; a: ReactNode };

type Props = {
  items: QAItem[];
  /** Optional h2 above the list. */
  title?: string;
  id?: string;
  className?: string;
};

export function QA({ items, title, id, className = "" }: Props) {
  if (!items.length) return null;
  return (
    <div id={id} className={className}>
      {title && (
        <h2 className="mb-6 font-display text-3xl font-extrabold text-brand-deep sm:text-4xl">
          {title}
        </h2>
      )}
      <div className="space-y-4">
        {items.map((it) => (
          <div
            key={it.q}
            className="rounded-(--radius-card) bg-foam p-5 shadow-card ring-1 ring-brand-line sm:p-6"
          >
            <h3 className="font-display text-2xl font-bold leading-snug text-brand-deep">{it.q}</h3>
            <p className="mt-2 leading-relaxed text-brand-ink [&_a]:font-medium [&_a]:text-brand [&_a]:underline [&_a]:decoration-sun [&_a]:decoration-2 [&_a]:underline-offset-4">
              {it.a}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
