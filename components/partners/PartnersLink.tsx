import Link from "next/link";
import { Section } from "@/components/ui/Section";
import type { Lang } from "@/lib/seo";

const COPY = {
  en: { title: "Partner deals", text: "Discounts for Speedy app members at partner shops, and RM1 off a car wash for partner members.", link: "See partner deals", href: "/partners/" },
  ms: { title: "Tawaran rakan niaga", text: "Diskaun untuk ahli app Speedy di kedai rakan niaga, dan diskaun RM1 cuci kereta untuk ahli rakan niaga.", link: "Lihat tawaran rakan niaga", href: "/ms/rakan-niaga/" },
  zh: { title: "合作优惠", text: "Speedy 应用会员在合作商家享折扣，合作商家会员洗车减 RM1。", link: "查看合作优惠", href: "/zh/partners/" },
};

export function PartnersLink({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <Section tone="soft" title={c.title} intro={c.text}>
      <Link href={c.href} className="inline-flex min-h-11 items-center rounded-full bg-brand px-6 font-bold text-white">
        {c.link}
      </Link>
    </Section>
  );
}
