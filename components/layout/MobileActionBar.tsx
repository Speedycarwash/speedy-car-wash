// Fixed bottom bar on phones: Call · WhatsApp · Directions. Hidden from md up.
import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import type { CallLine } from "@/lib/types";
import { CallChooser } from "./CallChooser";

type Props = { callLines: CallLine[]; whatsappUrl: string };

const item =
  "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-bold transition-colors";

export function MobileActionBar({ callLines, whatsappUrl }: Props) {
  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-line bg-foam/95 shadow-lift backdrop-blur md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex">
        <CallChooser lines={callLines} className={`${item} cursor-pointer text-brand hover:bg-brand-soft`}>
          <Phone className="size-5" aria-hidden />
          Call
        </CallChooser>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${item} bg-sun text-brand-ink hover:bg-sun-deep`}
        >
          <MessageCircle className="size-5" aria-hidden />
          WhatsApp
        </a>
        <Link href="/outlets/" className={`${item} text-brand hover:bg-brand-soft`}>
          <MapPin className="size-5" aria-hidden />
          Directions
        </Link>
      </div>
    </nav>
  );
}
