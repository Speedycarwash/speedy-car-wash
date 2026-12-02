import Link from "next/link";
import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import type { Outlet, Settings } from "@/lib/types";
import { callLines } from "@/lib/phones";
import { NAV } from "@/lib/nav";

type Props = { settings: Settings; outlets: Outlet[] };

const link = "inline-flex min-h-11 items-center gap-3 transition-colors duration-150 hover:text-sun";

export function Footer({ settings, outlets }: Props) {
  return (
    <footer className="ground-night relative overflow-hidden text-white/80">
      <div aria-hidden className="rainbow-bands h-2" />
      <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 md:pt-20">
        <p className="font-display text-5xl font-black italic leading-[0.9] text-white sm:text-6xl md:text-7xl">
          SPEEDY <span className="text-sun">CAR WASH</span>
        </p>
        <p className="mt-3 max-w-md text-lg">
          Auto drive-thru car wash in Sabah since {settings.foundedYear}. Fast, cheap &amp; clean.
        </p>
        <div aria-hidden className="lane-dash mt-10 h-[3px] w-full text-white/20" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.16em] text-sun">Talk to us</p>
          <ul className="space-y-1">
            <li>
              <a
                href={settings.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${link} font-bold text-white`}
              >
                <MessageCircle className="size-5 text-sun" aria-hidden />
                WhatsApp {settings.whatsappDisplay}
              </a>
            </li>
            {callLines(outlets).map((l) => (
              <li key={l.tel}>
                <a href={l.tel} className={link}>
                  <Phone className="size-5 text-sun" aria-hidden />
                  <span>
                    <span className="num">{l.display}</span>{" "}
                    <span className="text-white/60">({l.label})</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${settings.email}`} className={`${link} break-all`}>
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

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.16em] text-sun">Explore</p>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={link}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={settings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={settings.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                TikTok
              </a>
            </li>
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.16em] text-sun">Outlets</p>
          <ul>
            {outlets.map((o) => (
              <li key={o.slug}>
                <a href={o.mapsUrl} target="_blank" rel="noopener noreferrer" className={link}>
                  {o.name}
                  {o.expressLane && (
                    <span className="rounded-full bg-sun px-2 py-0.5 text-xs font-extrabold text-brand-ink">
                      Express Lane
                    </span>
                  )}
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
