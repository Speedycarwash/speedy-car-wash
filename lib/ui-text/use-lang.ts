"use client";
import { usePathname } from "next/navigation";
import { currentLang, langPath } from "../lang-path";
import type { Lang } from "../seo";

/** Language of the page being shown, read from the address. */
export function useLang(): Lang {
  return currentLang(usePathname());
}

export { langPath };
