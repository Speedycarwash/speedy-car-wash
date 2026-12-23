import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { localHref } from "@/lib/lang-path";
import type { Lang } from "@/lib/seo";

// From the partner posters supplied by the owner, December 2026. Do not add terms that are not on them.
type Text = Record<Lang, string>;

const MEMBER_SHOPS: { name: string; logo: string; off: string; note?: Text }[] = [
  { name: "One Stop Superstore", logo: "one-stop", off: "5%" },
  { name: "Warehouz", logo: "warehouz", off: "5%" },
  { name: "Seven Cloth & Co", logo: "seven", off: "5%" },
  { name: "Orange Convenience Store", logo: "orange", off: "3%", note: { en: "Groceries only", ms: "Barangan runcit sahaja", zh: "仅限杂货" } },
  { name: "Ninso", logo: "ninso", off: "2%" },
  {
    name: "Stanton Hotel",
    logo: "stanton",
    off: "12%",
    note: {
      en: "Walk-in. Stanton Sadong, Stanton Gaya, Stanton City, Stanton Borneo.",
      ms: "Walk-in. Stanton Sadong, Stanton Gaya, Stanton City, Stanton Borneo.",
      zh: "现场入住（walk-in）。Stanton Sadong、Stanton Gaya、Stanton City、Stanton Borneo",
    },
  },
];

const AICHA_BRANCHES = [
  "Royal Plaza Putatan", "Pekan Petagas Sabah", "Ketiau Tombovo Kota Kinabalu", "Plaza 333", "Megalong Mall Kota Kinabalu",
  "Beverly Hills", "Taman Suria Penampang", "Plaza Kivatu Penampang Sabah", "ITCC Shopping Mall Sabah", "Uptown Penampang (SBH)",
  "Bandar Baru Penampang", "Country Heights Plaza Sabah", "Central Shopping Plaza", "Cybercity Kepayan Kota Kinabalu",
  "Market 88 Kepayan", "Aeropod Kota Kinabalu", "Lido Square", "Lintas Jaya Kota Kinabalu", "Damai Plaza Kota Kinabalu",
  "City Parade", "KK Plaza Kota Kinabalu", "Centre Point Sabah", "Karamunsing Shopping KK", "Grace Square Kota Kinabalu",
  "V21 Residence", "Anjung Selera Likas", "Likas Jaya Kota Kinabalu", "Metro Town Kota Kinabalu", "Jalan Kilang Kolombong",
  "Inanam Mall Kota Kinabalu", "EG Mall Kota Kinabalu", "Menggatal Township", "One Borneo Hypermall Sabah",
  "Sepanggar Sulaman Kota Kinabalu", "University Plaza Sulaman", "Polytechnic Commercial Centre", "Taman Putera Jaya Telipok",
  "Telipok Ria", "UUC Telipok", "Tamparuli Point Sabah", "Tuaran Solaris", "Plaza Legacy Tuaran Sabah",
  "Pekan Tuaran Kota Kinabalu",
];

const COPY = {
  en: {
    eyebrow: "Partners",
    title: "Speedy partner deals",
    intro: "Speedy app members get discounts at partner shops, and partner members get RM1 off a car wash.",
    washTitle: "RM1 off your car wash",
    washText: "Show your official membership card or app from any of these partners to the cashier.",
    washDeal: "RM1 off a Normal Shampoo car wash at all Speedy outlets (Putatan, Kepayan, Penampang, Likas, Telipok, Tuaran).",
    washList: ["One Stop Superstore", "Ninso", "Warehouz", "Seven Cloth & Co", "Stanton Hotel (show your room card)"],
    memberTitle: "Discounts for Speedy app members",
    memberText: "Show the barcode under Member Corner in the Speedy app to the cashier. For Stanton Hotel, just show proof of your Speedy app membership when you book at the counter.",
    off: "off",
    jhTitle: "JH Bersatu Sdn Bhd, automotive centre",
    jhText: "Show your Speedy app account.",
    jhCombo: "Spend RM100 or more on one receipt at JH Bersatu and get RM5 off the Car Wash + Water Coating combo at Speedy.",
    jhList: ["10% off lubricants", "8% off sport rims", "Free lifetime rotation and balancing when you buy 2 tyres or more"],
    aiTitle: "Speedy x Ai-CHA receipt swap: RM1 off",
    aiList: [
      "Show your Speedy receipt and spend at least RM5 at Ai-CHA to get RM1 off.",
      "Show your Ai-CHA receipt and spend at least RM5 at Speedy to get RM1 off a Normal Shampoo car wash.",
      "1 December 2026 to 31 March 2027.",
    ],
    branches: `See the ${AICHA_BRANCHES.length} Ai-CHA branches`,
    poster: "poster",
  },
  ms: {
    eyebrow: "Rakan niaga",
    title: "Tawaran rakan niaga Speedy",
    intro: "Ahli app Speedy dapat diskaun di kedai rakan niaga, dan ahli rakan niaga dapat diskaun RM1 untuk cuci kereta.",
    washTitle: "Diskaun RM1 cuci kereta",
    washText: "Tunjukkan kad keahlian atau app rasmi daripada rakan niaga berikut kepada juruwang.",
    washDeal: "Diskaun RM1 untuk cuci kereta Shampoo Biasa di semua cawangan Speedy (Putatan, Kepayan, Penampang, Likas, Telipok, Tuaran).",
    washList: ["One Stop Superstore", "Ninso", "Warehouz", "Seven Cloth & Co", "Stanton Hotel (tunjukkan kad bilik penginapan)"],
    memberTitle: "Diskaun untuk ahli app Speedy",
    memberText: "Tunjukkan barcode di bahagian Member Corner dalam app Speedy kepada juruwang. Untuk Stanton Hotel, anda hanya perlu tunjukkan bukti keahlian app Speedy semasa membuat tempahan di kaunter.",
    off: "diskaun",
    jhTitle: "JH Bersatu Sdn Bhd, pusat automotif",
    jhText: "Tunjukkan akaun app Speedy anda.",
    jhCombo: "Berbelanja RM100 dan ke atas dalam satu resit di JH Bersatu dan nikmati diskaun RM5 untuk combo Cuci Kereta + Water Coating di Speedy.",
    jhList: ["Diskaun 10% minyak pelincir", "Diskaun 8% sport rim", "Percuma rotation dan balancing sepanjang hayat untuk pembelian 2 biji tayar ke atas"],
    aiTitle: "Resit Silang Speedy x Ai-CHA: diskaun RM1",
    aiList: [
      "Tunjukkan resit Speedy dan belanja minimum RM5 di Ai-CHA untuk diskaun RM1.",
      "Tunjukkan resit Ai-CHA dan belanja minimum RM5 di Speedy untuk diskaun RM1 cuci kereta Shampoo Biasa.",
      "1 Disember 2026 hingga 31 Mac 2027.",
    ],
    branches: `Lihat ${AICHA_BRANCHES.length} cawangan Ai-CHA`,
    poster: "poster",
  },
  zh: {
    eyebrow: "合作伙伴",
    title: "Speedy 合作优惠",
    intro: "Speedy 应用会员可在合作商家享折扣，合作商家会员洗车可减 RM1。",
    washTitle: "洗车减 RM1",
    washText: "向收银员出示以下合作商家的正式会员卡或应用，即可享优惠。",
    washDeal: "所有 Speedy 分店（Putatan、Kepayan、Penampang、Likas、Telipok、Tuaran）普通泡沫洗车减 RM1。",
    washList: ["One Stop Superstore", "Ninso", "Warehouz", "Seven Cloth & Co", "Stanton Hotel（出示房卡）"],
    memberTitle: "Speedy 应用会员折扣",
    memberText: "向收银员出示 Speedy 应用中 Member Corner 的条形码。在 Stanton Hotel，只需在柜台订房时出示 Speedy 应用会员证明。",
    off: "折扣",
    jhTitle: "JH Bersatu Sdn Bhd 汽车服务中心",
    jhText: "出示您的 Speedy 应用账户。",
    jhCombo: "在 JH Bersatu 单张收据消费满 RM100 或以上，即可在 Speedy 享洗车 + 水镀膜（Water Coating）套餐减 RM5。",
    jhList: ["润滑油 10% 折扣", "运动轮圈 8% 折扣", "购买 2 条或以上轮胎，终身免费轮胎换位与平衡"],
    aiTitle: "Speedy x Ai-CHA 收据互惠：减 RM1",
    aiList: [
      "出示 Speedy 收据，在 Ai-CHA 消费满 RM5，减 RM1。",
      "出示 Ai-CHA 收据，在 Speedy 消费满 RM5，普通泡沫洗车减 RM1。",
      "2026 年 12 月 1 日至 2027 年 3 月 31 日。",
    ],
    branches: `查看 ${AICHA_BRANCHES.length} 家 Ai-CHA 分店`,
    poster: "海报",
  },
};

// Headline figures, each linking to its section below.
const DEALS: { id: string; big: string; tone: string; label: Text }[] = [
  { id: "rm1", big: "RM1", tone: "bg-sun text-brand-ink", label: { en: "off your car wash for partner members", ms: "diskaun cuci kereta untuk ahli rakan niaga", zh: "合作商家会员洗车优惠" } },
  { id: "members", big: "12%", tone: "bg-rain-red text-white", label: { en: "highest discount at partner shops for Speedy app members", ms: "diskaun tertinggi di kedai rakan niaga untuk ahli app Speedy", zh: "Speedy 应用会员在合作商家可享的最高折扣" } },
  { id: "jh", big: "10%", tone: "bg-foam text-brand-ink", label: { en: "off lubricants at JH Bersatu", ms: "diskaun minyak pelincir di JH Bersatu", zh: "JH Bersatu 润滑油折扣" } },
  { id: "aicha", big: "RM1", tone: "bg-rain-blue text-white", label: { en: "off with a Speedy x Ai-CHA receipt", ms: "diskaun dengan resit Speedy x Ai-CHA", zh: "Speedy x Ai-CHA 收据优惠" } },
];
const APP = {
  en: { title: "Not a Speedy app member yet?", text: "Download the app to get member discounts at partner shops.", button: "Get the Speedy app", tap: "Tap a deal to see how to get it" },
  ms: { title: "Belum jadi ahli app Speedy?", text: "Muat turun app untuk nikmati diskaun ahli di kedai rakan niaga.", button: "Dapatkan app Speedy", tap: "Tekan tawaran untuk lihat cara tebus" },
  zh: { title: "还不是 Speedy 应用会员？", text: "下载应用，即可在合作商家享会员折扣。", button: "下载 Speedy 应用", tap: "点击优惠查看领取方式" },
};

const card = "rounded-(--radius-card) border border-brand-line bg-foam p-6 shadow-card";

function Poster({ src, alt }: { src: string; alt: string }) {
  return (
    <Image src={src} alt={alt} width={1020} height={1020} sizes="(min-width: 768px) 480px, 100vw" className="h-auto w-full rounded-(--radius-card) shadow-card" />
  );
}

export function PartnersBody({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro}>
        <p className="mt-8 text-sm font-extrabold uppercase tracking-[0.14em] text-sun">{APP[lang].tap}</p>
        <ul className="mt-3 grid list-none grid-cols-2 gap-3 lg:grid-cols-4">
          {DEALS.map((d) => (
            <li key={d.id}>
              <a href={`#${d.id}`} className={`block h-full rounded-(--radius-card) p-4 shadow-lift transition-transform hover:-translate-y-1 motion-reduce:transition-none ${d.tone}`}>
                <span className="num block text-4xl font-black italic sm:text-5xl">{d.big}</span>
                <span className="mt-1 block text-sm font-bold leading-snug">{d.label[lang]}</span>
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <Section id="rm1" title={c.washTitle} intro={c.washText}>
        <p className="mb-8 rounded-(--radius-card) bg-sun p-6 text-lg font-bold text-brand-ink">{c.washDeal}</p>
        <ul className="grid list-none gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {c.washList.map((n) => (
            <li key={n} className={`${card} font-bold`}>{n}</li>
          ))}
        </ul>
      </Section>

      <Section id="members" tone="soft" title={c.memberTitle} intro={c.memberText}>
        <ul className="grid list-none grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {MEMBER_SHOPS.map((s) => (
            <li key={s.name} className="relative flex flex-col items-center rounded-(--radius-card) border border-brand-line bg-foam p-3 text-center shadow-card sm:p-6">
              <span className="num absolute right-3 top-3 -rotate-6 rounded-xl bg-rain-red px-3 py-1 text-white shadow-card">
                <span className="block text-2xl font-black italic leading-none">{s.off}</span>
                <span className="block text-[0.65rem] font-extrabold uppercase">{c.off}</span>
              </span>
              <Image src={`/images/partners/${s.logo}.webp`} alt="" width={96} height={96} className="mt-10 size-20 rounded-2xl sm:mt-6 sm:size-24" />
              <h3 className="mt-3 text-2xl sm:text-3xl">{s.name}</h3>
              {s.note && <p className="mt-1 text-sm text-muted">{s.note[lang]}</p>}
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-10 max-w-xl">
          <Poster src="/images/partner-member-discounts-2.jpg" alt={`${c.memberTitle} (${c.poster})`} />
        </div>
      </Section>

      <Section id="jh" title={c.jhTitle} intro={c.jhText}>
        <p className="mb-8 rounded-(--radius-card) bg-sun p-6 text-lg font-bold text-brand-ink">{c.jhCombo}</p>
        <div className="grid items-start gap-8 md:grid-cols-2">
          <ul className="grid list-none gap-3">
            {c.jhList.map((n) => (
              <li key={n} className={`${card} font-bold`}>{n}</li>
            ))}
          </ul>
          <Poster src="/images/partner-jh-bersatu.webp" alt={`JH Bersatu (${c.poster})`} />
        </div>
      </Section>

      <Section id="aicha" tone="soft" title={c.aiTitle}>
        <ul className="mb-8 list-disc space-y-2 pl-5 text-lg">
          {c.aiList.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <div className="grid items-start gap-8 md:grid-cols-2">
          <Poster src="/images/partner-aicha.webp" alt={`Speedy x Ai-CHA (${c.poster})`} />
          <Poster src="/images/partner-aicha-branches.webp" alt={`Ai-CHA (${c.poster})`} />
        </div>
        <details className={`${card} mt-8`}>
          <summary className="min-h-11 cursor-pointer font-bold">{c.branches}</summary>
          <ol className="mt-4 list-decimal gap-x-10 pl-6 sm:columns-2 lg:columns-3">
            {AICHA_BRANCHES.map((b) => (
              <li key={b}>Ai-CHA {b}</li>
            ))}
          </ol>
        </details>
      </Section>

      <section className="ground-sun py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-5xl sm:text-6xl">{APP[lang].title}</h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-lg">{APP[lang].text}</p>
          <div className="mt-8">
            <Button href={localHref(lang, "/mobile-app/")} variant="brand">
              {APP[lang].button}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
