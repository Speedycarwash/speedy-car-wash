// Link to the other-language version of a page. The label is written in the target language.
import Link from "next/link";
import { Languages } from "lucide-react";
import { t } from "@/lib/i18n";
import type { Lang } from "@/lib/seo";

export function LangSwitch({
  lang,
  href,
  className = "",
}: {
  /** Language of the page the link sits on. */
  lang: Lang;
  /** Path of the other-language version. */
  href: string;
  className?: string;
}) {
  const other: Lang = lang === "en" ? "ms" : "en";
  return (
    <Link
      href={href}
      hrefLang={other === "ms" ? "ms-MY" : "en-MY"}
      lang={other}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-white/70 px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-brand-deep ${className}`}
    >
      <Languages aria-hidden className="size-4" />
      {t(lang).langSwitch}
    </Link>
  );
}
