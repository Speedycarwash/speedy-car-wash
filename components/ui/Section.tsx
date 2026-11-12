// LOCKED primitive. Consistent section spacing, width and heading block.
// tone: "white" | "soft" (light blue tint) | "deep" (dark blue, white text)
// Props are shared with every page: do not change them.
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
  deep: "ground-deep",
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
  const center = align === "center";
  const deep = tone === "deep";
  return (
    <section id={id} className={`${tones[tone]} py-16 sm:py-20 md:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        {(eyebrow || title || intro) && (
          <header className={`mb-10 max-w-3xl md:mb-14 ${center ? "mx-auto text-center" : ""}`}>
            {eyebrow && (
              <p
                className={`mb-4 inline-flex items-center gap-2.5 text-sm font-extrabold uppercase tracking-[0.16em] ${
                  deep ? "text-sun" : "text-brand"
                } ${center ? "justify-center" : ""}`}
              >
                <span
                  aria-hidden
                  className={`lane-dash h-[3px] w-8 ${deep ? "text-sun" : "text-brand"}`}
                />
                {eyebrow}
              </p>
            )}
            {title && <h2 className="text-5xl sm:text-6xl md:text-7xl">{title}</h2>}
            {intro && (
              <p
                className={`mt-5 max-w-[62ch] text-lg md:text-xl ${
                  deep ? "text-white/85" : "text-muted"
                } ${center ? "mx-auto" : ""}`}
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
