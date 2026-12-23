// "Speedy at a glance": the company facts in plain HTML sentences, so search engines and AI
// assistants can quote them. Only facts the owner has confirmed or that are in the content data.
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { localHref } from "@/lib/lang-path";
import type { Lang } from "@/lib/seo";
import type { Outlet, Settings } from "@/lib/types";

const COPY = {
  en: {
    title: "Speedy Car Wash at a glance",
    summary: (company: string, year: number, count: number, from: string) =>
      `Speedy Car Wash is a drive-thru car wash in Sabah, Malaysia, operated by ${company.replace(/\.$/, "")}. It started in ${year} and has ${count} outlets, open daily from 8AM to 8PM. A normal wash starts from ${from}, takes about 4 minutes, and you stay in your car.`,
    company: "Company",
    started: "Started",
    outlets: "Outlets",
    hours: "Opening hours",
    hoursText: "Every day, 8AM to 8PM, including public holidays unless we announce a change.",
    services: "Services",
    servicesText: "Drive-thru wash, Rainbow Shampoo wash, vacuum, water coating, wax and polish, anti-bacteria fogging, motorbike wash and van wash. Express Lane at Likas only.",
    different: "What is different",
    differentText: "We were the first in Malaysia to bring in the flat conveyor, which suits all types of cars, including low-chassis ones.",
    payment: "Payment",
    paymentText: "Cash, QR payment, the Speedy app and e-wallets such as Shopee and Grab. No cards.",
    contact: "Contact",
    email: "Email",
  },
  ms: {
    title: "Speedy Car Wash secara ringkas",
    summary: (company: string, year: number, count: number, from: string) =>
      `Speedy Car Wash ialah cuci kereta pandu lalu di Sabah, Malaysia, dikendalikan oleh ${company.replace(/\.$/, "")}. Ia bermula pada ${year} dan ada ${count} cawangan, buka setiap hari 8 pagi hingga 8 malam. Cuci biasa dari ${from}, lebih kurang 4 minit, dan anda kekal dalam kereta.`,
    company: "Syarikat",
    started: "Mula beroperasi",
    outlets: "Cawangan",
    hours: "Waktu operasi",
    hoursText: "Setiap hari, 8 pagi hingga 8 malam, termasuk cuti umum kecuali ada makluman pertukaran waktu.",
    services: "Servis",
    servicesText: "Cuci pandu lalu, cuci Syampu Pelangi, vakum, water coating, wax dan polish, fogging anti bakteria, cuci motosikal dan cuci van. Laluan Ekspres di Likas sahaja.",
    different: "Apa yang berbeza",
    differentText: "Kami yang pertama di Malaysia membawa masuk konveyor rata, sesuai untuk semua jenis kereta termasuk yang casisnya rendah.",
    payment: "Bayaran",
    paymentText: "Tunai, bayaran QR, app Speedy dan e-wallet seperti Shopee dan Grab. Tidak terima kad.",
    contact: "Hubungi",
    email: "E-mel",
  },
  zh: {
    title: "Speedy Car Wash 简介",
    summary: (company: string, year: number, count: number, from: string) =>
      `Speedy Car Wash 是马来西亚沙巴的免下车洗车场，由 ${company} 经营。创立于 ${year} 年，现有 ${count} 家分店，每天早上 8 点至晚上 8 点营业。普通洗车 ${from} 起，约 4 分钟完成，您全程留在车内。`,
    company: "公司",
    started: "创立年份",
    outlets: "分店",
    hours: "营业时间",
    hoursText: "每天早上 8 点至晚上 8 点，公共假期照常营业，除非另行公布。",
    services: "服务",
    servicesText: "免下车洗车、彩虹洗车液洗车、吸尘、水镀膜、打蜡与抛光、抗菌雾化消毒、摩托车清洗和厢型车清洗。快速通道仅限 Likas。",
    different: "我们的特色",
    differentText: "我们是马来西亚首家引进平板输送带的洗车场，适合各种车型，包括低底盘车。",
    payment: "付款方式",
    paymentText: "现金、二维码付款、Speedy 应用，以及 Shopee、Grab 等电子钱包。不接受银行卡。",
    contact: "联系方式",
    email: "电邮",
  },
} as const;

const linkCls = "font-semibold text-brand underline decoration-sun decoration-2 underline-offset-4";

export function AboutFacts({ lang, settings, outlets, from }: { lang: Lang; settings: Settings; outlets: Outlet[]; from: string }) {
  const c = COPY[lang];
  const rows: [string, React.ReactNode][] = [
    [c.company, `${settings.companyName} (${settings.companyReg})`],
    [c.started, settings.foundedYear],
    [
      c.outlets,
      outlets.map((o, i) => (
        <span key={o.slug}>
          {i > 0 && (lang === "zh" ? "、" : ", ")}
          <Link href={localHref(lang, `/outlets/${o.slug}/`)} className={linkCls}>
            {o.name}
          </Link>
        </span>
      )),
    ],
    [c.hours, c.hoursText],
    [c.services, c.servicesText],
    [c.different, c.differentText],
    [c.payment, c.paymentText],
    [
      c.contact,
      <>
        <a href={settings.whatsappUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
          WhatsApp {settings.whatsappDisplay}
        </a>
        {" · "}
        {c.email}:{" "}
        <a href={`mailto:${settings.email}`} className={linkCls}>
          {settings.email}
        </a>
      </>,
    ],
  ];

  return (
    <Section tone="soft" title={c.title}>
      <p className="max-w-[68ch] text-lg leading-relaxed">{c.summary(settings.companyName, settings.foundedYear, outlets.length, from)}</p>
      <dl className="mt-8 divide-y divide-brand-line">
        {rows.map(([term, value]) => (
          <div key={term} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
            <dt className="font-bold text-brand-deep">{term}</dt>
            <dd className="leading-relaxed">{value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
