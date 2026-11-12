import Link from "next/link";
import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import type { Outlet, Settings } from "@/lib/types";
import { callLines } from "@/lib/phones";
import { NAV } from "@/lib/nav";

type Props = { settings: Settings; outlets: Outlet[] };

export function Footer({ settings, outlets }: Props) {
  return (
    <footer className="bg-brand-ink text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl font-extrabold italic text-white">
            SPEEDY <span className="text-sun">CAR WASH</span>
          </p>
          <p className="mt-3 max-w-sm">
            Auto drive-thru car wash in Sabah since {settings.foundedYear}. Fast, cheap &amp; clean.
          </p>
          <ul className="mt-6 space-y-3">
            <li>
              <a
                href={settings.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-3 hover:text-sun"
              >
                <MessageCircle className="size-5 text-sun" aria-hidden />
                WhatsApp {settings.whatsappDisplay}
              </a>
            </li>
            {callLines(outlets).map((l) => (
              <li key={l.tel}>
                <a href={l.tel} className="inline-flex min-h-11 items-center gap-3 hover:text-sun">
                  <Phone className="size-5 text-sun" aria-hidden />
                  <span>
                    {l.display} <span className="text-white/60">({l.label})</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${settings.email}`}
                className="inline-flex min-h-11 items-center gap-3 break-all hover:text-sun"
              >
                <Mail className="size-5 text-sun" aria-hidden />
                {settings.email}
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-3">
              <Clock className="size-5 text-sun" aria-hidden />
              {settings.hours}, all outlets
            </li>
          </ul>
        </div>

        <nav aria-label="Footer">
          <p className="mb-3 font-bold text-white">Explore</p>
          <ul className="space-y-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="inline-flex min-h-10 items-center hover:text-sun">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={settings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center hover:text-sun"
              >
                Facebook
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <p className="mb-3 font-bold text-white">Outlets</p>
          <ul className="space-y-1">
            {outlets.map((o) => (
              <li key={o.slug}>
                <a
                  href={o.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center hover:text-sun"
                >
                  {o.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-6 text-sm text-white/60 sm:px-6">
          © Speedy Car Wash. {settings.companyName} {settings.companyReg}
        </p>
      </div>
    </footer>
  );
}
