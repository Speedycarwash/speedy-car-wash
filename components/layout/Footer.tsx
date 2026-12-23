"use client";
import Link from "next/link";
import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import type { Outlet, Settings } from "@/lib/types";
import { callLines } from "@/lib/phones";
import { NAV } from "@/lib/nav";
import { ROUTES } from "@/lib/i18n";
import { localHref } from "@/lib/lang-path";
import { htmlLang, tr, trHours } from "@/lib/ui-text";
import { useLang } from "@/lib/ui-text/use-lang";

type Props = { settings: Settings; outlets: Outlet[] };

const link = "inline-flex min-h-11 items-center gap-3 transition-colors duration-150 hover:text-sun";

export function Footer({ settings, outlets }: Props) {
  const lang = useLang();
  return (
    <footer lang={htmlLang(lang)} className="ground-night relative overflow-hidden text-white/80">
      <div aria-hidden className="rainbow-bands h-2" />
      <div className="mx-auto max-w-6xl px-4 pt-14 sm:px-6 md:pt-20">
        <p className="latin font-display text-5xl font-black italic leading-[0.9] text-white sm:text-6xl md:text-7xl">
          SPEEDY <span className="text-sun">CAR WASH</span>
        </p>
        <p className="mt-3 max-w-md text-lg">
          {tr(lang, "Auto drive-thru car wash in Sabah since {year}. Fast, cheap & clean.", { year: settings.foundedYear })}
        </p>
        <div aria-hidden className="lane-dash mt-10 h-[3px] w-full text-white/20" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.16em] text-sun">{tr(lang, "Talk to us")}</p>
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
              {tr(lang, "{hours}, all outlets", { hours: trHours(lang, settings.hours) })}
            </li>
          </ul>
        </div>

        <nav aria-label={tr(lang, "Footer")} className="md:col-span-3 md:col-start-7">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.16em] text-sun">{tr(lang, "Explore")}</p>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={localHref(lang, n.href)} className={link}>
                  {tr(lang, n.label)}
                </Link>
              </li>
            ))}
            <li>
              <Link href={ROUTES[lang].faq} className={link}>
                {{ en: "FAQ", ms: "Soalan lazim", zh: "常见问题" }[lang]}
              </Link>
            </li>
            <li>
              <Link href={localHref(lang, "/partners/")} className={link}>
                {{ en: "Partners", ms: "Rakan niaga", zh: "合作伙伴" }[lang]}
              </Link>
            </li>
            <li>
              <Link href="/privacy/" className={link}>
                {{ en: "Privacy", ms: "Privasi", zh: "隐私政策" }[lang]}
              </Link>
            </li>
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
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.16em] text-sun">{tr(lang, "Outlets")}</p>
          <ul>
            {outlets.map((o) => (
              <li key={o.slug}>
                <a href={o.mapsUrl} target="_blank" rel="noopener noreferrer" className={link}>
                  {o.name}
                  {o.expressLane && (
                    <span className="rounded-full bg-sun px-2 py-0.5 text-xs font-extrabold text-brand-ink">
                      {tr(lang, "Express Lane")}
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
