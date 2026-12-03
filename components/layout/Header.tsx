"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { NAV } from "@/lib/nav";
import { currentLang, langPath } from "@/lib/lang-path";
import type { CallLine } from "@/lib/types";
import { CallChooser } from "./CallChooser";


type Props = { logoSrc: string; callLines: CallLine[]; support: { display: string; url: string } };

const LANGS = [
  { code: "en", label: "EN", tag: "en", hreflang: "en-MY" },
  { code: "ms", label: "BM", tag: "ms", hreflang: "ms-MY" },
  { code: "zh", label: "中文", tag: "zh-Hans", hreflang: "zh-Hans-MY" },
] as const;

export function Header({ logoSrc, callLines, support }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the menu is open; links close it on click.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const lang = currentLang(pathname);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href.replace(/\/$/, ""));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-brand-deep shadow-card" : "bg-transparent"
      }`}
    >
      <div
        aria-hidden
        className={`rainbow-bands absolute inset-x-0 bottom-0 h-1 transition-opacity duration-300 ${
          scrolled || open ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 md:h-20">
        <Link href="/" className="flex items-center gap-2" aria-label="Speedy Car Wash home">
          <Image
            src={logoSrc}
            alt=""
            width={44}
            height={44}
            className="size-10 -rotate-3 rounded-xl object-cover shadow-card md:size-11"
            preload
          />
          <span className="font-display text-xl font-black italic leading-none sm:whitespace-nowrap sm:text-2xl tracking-tight text-white md:text-[1.7rem] xl:text-2xl">
            SPEEDY <span className="block whitespace-nowrap text-sun sm:inline">CAR WASH</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-2.5 text-sm font-bold transition-colors duration-150 ${
                    isActive(n.href) ? "bg-sun text-brand-ink" : "text-white hover:bg-white/12 hover:text-sun"
                  }`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full border-2 border-white/70 p-0.5 text-sm font-extrabold"
          >
            {LANGS.map((l) =>
              lang === l.code ? (
                <span
                  key={l.code}
                  aria-current="true"
                  lang={l.tag}
                  className="rounded-full bg-sun px-2 py-1 text-brand-ink sm:px-2.5"
                >
                  {l.label}
                </span>
              ) : (
                <Link
                  key={l.code}
                  href={langPath(pathname, l.code)}
                  hrefLang={l.hreflang}
                  lang={l.tag}
                  className="rounded-full px-2 py-1 text-white hover:text-sun sm:px-2.5"
                >
                  {l.label}
                </Link>
              ),
            )}
          </div>
          <CallChooser
            lines={callLines}
            support={support}
            className="bevel hidden min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-sun px-4 text-sm font-extrabold text-brand-ink transition-[background-color,transform] duration-150 hover:bg-sun-deep active:scale-[0.97] md:inline-flex"
          >
            <Phone className="size-4" aria-hidden />
            Call an outlet
          </CallChooser>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10 xl:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto bg-brand-deep px-4 pb-28 pt-4 xl:hidden"
      >
        <ul className="flex flex-col">
          {NAV.map((n) => (
            <li key={n.href} className="border-b border-white/10">
              <Link
                href={n.href}
                aria-current={isActive(n.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`flex min-h-16 items-center font-display text-4xl font-black italic ${
                  isActive(n.href) ? "text-sun" : "text-white"
                }`}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
