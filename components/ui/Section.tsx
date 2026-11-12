// LOCKED primitive. Consistent section spacing, width and heading block.
// tone: "white" | "soft" (light blue tint) | "deep" (dark blue, white text)
import type { ReactNode } from "react";

type Props = {
  id?: string;
  tone?: "white" | "soft" | "deep";
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  children: ReactNode;
};

const tones = {
  white: "bg-foam text-brand-ink",
  soft: "bg-brand-soft text-brand-ink",
  deep: "bg-brand-deep text-white",
};

export function Section({
  id,
  tone = "white",
  eyebrow,
  title,
  intro,
  align = "left",
  className = "",
  children,
}: Props) {
  const center = align === "center" ? "text-center mx-auto" : "";
  return (
    <section id={id} className={`${tones[tone]} py-16 md:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {(eyebrow || title || intro) && (
          <header className={`mb-10 max-w-2xl md:mb-14 ${center}`}>
            {eyebrow && (
              <p
                className={`mb-3 text-sm font-bold uppercase tracking-[0.18em] ${
                  tone === "deep" ? "text-sun" : "text-brand"
                }`}
              >
                {eyebrow}
              </p>
            )}
            {title && <h2 className="text-4xl sm:text-5xl md:text-6xl">{title}</h2>}
            {intro && (
              <p
                className={`mt-4 text-lg ${tone === "deep" ? "text-white/85" : "text-muted"}`}
              >
                {intro}
              </p>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
