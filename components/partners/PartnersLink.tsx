import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Lang } from "@/lib/seo";

const COPY = {
  en: { eyebrow: "Partner deals", title: "Save at partner shops too", text: "Speedy app members get discounts at partner shops, and partner members get RM1 off a car wash.", upTo: "Up to", off: "off", link: "See all deals", href: "/partners/" },
  ms: { eyebrow: "Tawaran rakan niaga", title: "Jimat di kedai rakan niaga juga", text: "Ahli app Speedy dapat diskaun di kedai rakan niaga, dan ahli rakan niaga dapat diskaun RM1 cuci kereta.", upTo: "Sehingga", off: "diskaun", link: "Lihat semua tawaran", href: "/ms/rakan-niaga/" },
  zh: { eyebrow: "合作优惠", title: "在合作商家也能省", text: "Speedy 应用会员在合作商家享折扣，合作商家会员洗车减 RM1。", upTo: "高达", off: "折扣", link: "查看全部优惠", href: "/zh/partners/" },
};

const LOGOS = ["one-stop", "warehouz", "seven", "orange", "ninso", "stanton", "jh-bersatu", "ai-cha"];

// Banner on the promotion page. The whole card is one link.
export function PartnersLink({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <section className="bg-brand-soft py-12 sm:py-16">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <Link href={c.href} className="group ground-blue relative block overflow-hidden rounded-(--radius-card) p-6 shadow-lift sm:p-10">
          <div aria-hidden className="rainbow-bands absolute inset-x-0 top-0 h-2.5" />
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="inline-block -skew-x-6 rounded-md bg-sun px-3 py-1 text-sm font-extrabold uppercase tracking-[0.14em] text-brand-ink">{c.eyebrow}</p>
              <h2 className="mt-4 text-5xl sm:text-6xl">{c.title}</h2>
              <p className="mt-3 max-w-[48ch] text-lg text-white/90">{c.text}</p>
            </div>
            <p className="num shrink-0 -rotate-6 self-start rounded-2xl bg-rain-red px-6 py-4 text-center text-white shadow-lift md:self-center">
              <span className="block text-sm font-extrabold uppercase">{c.upTo}</span>
              <span className="block text-6xl font-black italic leading-none sm:text-7xl">12%</span>
              <span className="block text-sm font-extrabold uppercase">{c.off}</span>
            </p>
          </div>
          <ul aria-hidden className="mt-7 grid w-fit list-none grid-cols-4 gap-3 sm:flex sm:flex-wrap">
            {LOGOS.map((l) => (
              <li key={l}>
                <Image src={`/images/partner-logos/${l}.webp`} alt="" width={64} height={64} className="size-14 rounded-xl bg-white shadow-card sm:size-16" />
              </li>
            ))}
          </ul>
          <span className="bevel mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-sun px-8 text-lg font-extrabold text-brand-ink group-hover:bg-sun-deep">
            {c.link}
            <ArrowRight aria-hidden className="size-5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
          </span>
        </Link>
      </div>
    </section>
  );
}
