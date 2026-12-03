"use client";
// Fixed bottom bar on phones: Call · WhatsApp · Directions. Hidden from md up.
import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import type { CallLine } from "@/lib/types";
import { localHref } from "@/lib/lang-path";
import { htmlLang, tr } from "@/lib/ui-text";
import { useLang } from "@/lib/ui-text/use-lang";
import { CallChooser } from "./CallChooser";

type Props = { callLines: CallLine[]; whatsappUrl: string; whatsappDisplay: string };

const item =
  "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-extrabold tracking-wide transition-colors duration-150";

export function MobileActionBar({ callLines, whatsappUrl, whatsappDisplay }: Props) {
  const lang = useLang();
  return (
    <nav
      lang={htmlLang(lang)}
      aria-label={tr(lang, "Quick actions")}
      className="fixed inset-x-0 bottom-0 z-40 bg-brand-deep shadow-lift md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div aria-hidden className="rainbow-bands h-1" />
      <div className="flex">
        <CallChooser
          lines={callLines}
          support={{ display: whatsappDisplay, url: whatsappUrl }}
          className={`${item} cursor-pointer text-white hover:bg-white/10`}>
          <Phone className="size-5" aria-hidden />
          {tr(lang, "Call")}
        </CallChooser>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} bevel bg-sun text-brand-ink hover:bg-sun-deep`}
        >
          <MessageCircle className="size-5" aria-hidden />
          WhatsApp
        </a>
        <Link href={localHref(lang, "/outlets/")} className={`${item} text-white hover:bg-white/10`}>
          <MapPin className="size-5" aria-hidden />
          {tr(lang, "Directions")}
        </Link>
      </div>
    </nav>
  );
}
