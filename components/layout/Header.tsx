"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { NAV } from "@/lib/nav";
import type { CallLine } from "@/lib/types";
import { CallChooser } from "./CallChooser";


type Props = { logoSrc: string; callLines: CallLine[] };

export function Header({ logoSrc, callLines }: Props) {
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

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href.replace(/\/$/, ""));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? "bg-brand-deep/95 shadow-card backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:h-20">
        <Link href="/" className="flex items-center gap-2" aria-label="Speedy Car Wash home">
          <Image
            src={logoSrc}
            alt=""
            width={44}
            height={44}
            className="size-10 rounded-xl object-cover md:size-11"
            priority
          />
          <span className="font-display text-xl font-extrabold italic text-white md:text-2xl">
            SPEEDY <span className="text-sun">CAR WASH</span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  aria-current={isActive(n.href) ? "page" : undefined}
                  className={`rounded-full px-3 py-2 text-sm font-semibold transition-colors ${
                    isActive(n.href) ? "bg-white/15 text-sun" : "text-white hover:text-sun"
                  }`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <CallChooser
            lines={callLines}
            className="hidden min-h-11 cursor-pointer items-center gap-2 rounded-full bg-sun px-4 text-sm font-bold text-brand-ink transition-colors hover:bg-sun-deep md:inline-flex"
          >
            <Phone className="size-4" aria-hidden />
            Call an outlet
          </CallChooser>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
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
        className="h-[calc(100dvh-4rem)] overflow-y-auto bg-brand-deep px-4 pb-28 pt-2 lg:hidden"
      >
        <ul className="flex flex-col">
          {NAV.map((n) => (
            <li key={n.href} className="border-b border-white/10">
              <Link
                href={n.href}
                aria-current={isActive(n.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`flex min-h-14 items-center font-display text-3xl font-extrabold italic ${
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
