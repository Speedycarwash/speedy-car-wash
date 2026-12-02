// Link to another-language version of a page. The label is written in the target language.
import Link from "next/link";
import { Languages } from "lucide-react";
import { HREFLANG, type Lang } from "@/lib/seo";

const LABEL: Record<Lang, string> = {
  en: "Read in English",
  ms: "Baca dalam Bahasa Melayu",
  zh: "阅读中文版",
};

export function LangSwitch({
  lang,
  href,
  target,
  className = "",
}: {
  /** Language of the page the link sits on. */
  lang: Lang;
  /** Path of the other-language version. */
  href: string;
  /** Language the link goes to. Defaults to the other of English/Malay. */
  target?: Lang;
  className?: string;
}) {
  const other: Lang = target ?? (lang === "en" ? "ms" : "en");
  return (
    <Link
      href={href}
      hrefLang={HREFLANG[other]}
      lang={other}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-white/70 px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-brand-deep ${className}`}
    >
      <Languages aria-hidden className="size-4" />
      {LABEL[other]}
    </Link>
  );
}
