// The Speedy app page, shared by the English (/mobile-app/), Malay (/ms/aplikasi/) and Chinese (/zh/mobile-app/) routes.
// All copy lives in COPY below so the two languages stay in step.
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  Banknote,
  CalendarCheck,
  Cake,
  Coins,
  Disc3,
  Download,
  Gift,
  Percent,
  Store,
  Target,
  Ticket,
  Trophy,
  Users,
  Wallet,
} from "lucide-react";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";
import type { Lang } from "@/lib/seo";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

// Same store links as the /app/ redirect. Settings can override them later.
const APP_STORE = "https://apps.apple.com/my/app/speedy-car-wash/id1565298898";
const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=my.trilobyte.speedycarwash";

// Direct Android APK for Huawei phones, which have no Google Play. Same file as the QR code.
const HUAWEI_APK = "https://drive.google.com/file/d/1zJHCP7V2m4rQSIy6U3oC-ukzJKH9UvvY/view";

const ICONS: LucideIcon[] = [
  Gift, Wallet, Users, Percent, Coins, Ticket, Cake, Target, Banknote, CalendarCheck, Trophy, Disc3, Store,
];

type Tier = { name: string; points: string; cashback: string | null; spin: boolean };
const TIERS: Tier[] = [
  { name: "Basic", points: "0.5", cashback: null, spin: false },
  { name: "Silver", points: "1", cashback: "1%", spin: true },
  { name: "Gold", points: "1", cashback: "2%", spin: true },
  { name: "Platinum", points: "2", cashback: "3%", spin: true },
];

type Benefit = { title: string; text: string; chips?: "points" | "cashback" };

const COPY = {
  en: {
    eyebrow: "Speedy Car Wash App 2.0",
    title: "More ways to save.",
    intro:
      "Collect points, earn cash back, redeem rewards and get a free Normal Wash when you top up RM10 for the first time.",
    appStore: "Download on the App Store",
    playStore: "Get it on Google Play",
    huawei: "Huawei: download APK",
    offerTitle: "Free voucher!",
    offerText: "Top up at least RM10 for the first time and get 1 Normal Wash free.",
    benefitsEyebrow: "App benefits",
    benefitsTitle: "13 reasons to use the Speedy app",
    benefitsIntro: "Everything in one app: save, collect and redeem.",
    tierEyebrow: "Tier benefits",
    tierTitle: "Level up, earn more",
    tierIntro: "The higher your tier, the more points and cash back you earn.",
    tierCaption: "Speedy Car Wash app tier comparison",
    cols: { tier: "Tier", points: "Reward points", cashback: "Cash back", spin: "Spin wheel" },
    pointsFmt: (p: string) => `RM1 = ${p} ${p === "1" ? "point" : "points"}`,
    spinYes: "1 free spin",
    tierNote: "Spin wheel: spend RM10 or more in the app. You can also use 150 points for 1 spin.",
    downloadEyebrow: "Download now",
    downloadTitle: "Get the Speedy app",
    scan: "On a computer? Scan the QR code with your phone.",
    qrAlt: "QR codes to download the Speedy Car Wash app from Google Play, the App Store or as a direct Android APK",
    posterAlt:
      "Speedy Car Wash App 2.0 poster with new features: discounts, top-up bonus, free voucher, referral, cash back, missions, tier benefits and spin wheel",
    memberPrices: "See member prices",
    benefits: [
      { title: "Free Normal Wash", text: "Top up at least RM10 for the first time and get 1 Normal Wash free!" },
      { title: "Top-Up Bonus", text: "Get extra top-up bonuses whenever a seasonal promotion is on." },
      { title: "Referral RM5", text: "Invite a friend with your Referral QR and you both get an RM5 voucher!" },
      { title: "Service & Product Discounts", text: "Enjoy discounts on selected services and products." },
      {
        title: "Reward Points",
        text: "Every ringgit you spend earns points. The higher your tier, the more points you get.",
        chips: "points",
      },
      { title: "Redeem with Points", text: "Use your points to redeem selected services or products." },
      {
        title: "Birthday Reward",
        text: "Get a special reward on your birthday. Remember to update your birth date in the app!",
      },
      { title: "Missions", text: "Complete missions to earn even more rewards!" },
      { title: "Cash Back", text: "Earn cash back based on your tier.", chips: "cashback" },
      { title: "Daily Check-In", text: "Check in every day to collect points and redeem rewards!" },
      {
        title: "Tier Benefits",
        text: "Level up your tier to unlock more perks. See the full comparison below.",
      },
      {
        title: "Spin Wheel",
        text: "Spend RM10 or more in the app for 1 free spin if you are Silver, Gold or Platinum, or use 150 points for 1 spin. Try your luck and win great vouchers!",
      },
      {
        title: "Member Discounts at Partner Shops",
        text: "Enjoy discounts and perks from selected Speedy partner shops.",
      },
    ] as Benefit[],
  },
  ms: {
    eyebrow: "App Speedy Car Wash 2.0",
    title: "Lagi banyak cara untuk jimat.",
    intro:
      "Kumpul points, dapat cash back, tebus rewards dan nikmati cucian biasa percuma untuk tambah nilai pertama RM10.",
    appStore: "Muat turun di App Store",
    playStore: "Dapatkan di Google Play",
    huawei: "Huawei: muat turun APK",
    offerTitle: "Baucer percuma!",
    offerText: "Tambah nilai kali pertama (minimum RM10) dan dapat 1 cucian biasa secara percuma.",
    benefitsEyebrow: "Kelebihan app",
    benefitsTitle: "13 sebab untuk guna app Speedy",
    benefitsIntro: "Semuanya dalam satu app: jimat, kumpul dan tebus.",
    tierEyebrow: "Tier benefit",
    tierTitle: "Naik tier, lagi banyak untung",
    tierIntro: "Semakin tinggi tier anda, semakin banyak mata dan cash back yang anda dapat.",
    tierCaption: "Perbandingan tier app Speedy Car Wash",
    cols: { tier: "Tier", points: "Mata ganjaran", cashback: "Cash back", spin: "Spin wheel" },
    pointsFmt: (p: string) => `RM1 = ${p} point`,
    spinYes: "1 spin percuma",
    tierNote: "Spin wheel: belanja RM10 ke atas melalui app. Boleh juga guna 150 points untuk 1 spin.",
    downloadEyebrow: "Muat turun sekarang",
    downloadTitle: "Download app Speedy",
    scan: "Guna komputer? Imbas kod QR dengan telefon anda.",
    qrAlt: "Kod QR untuk muat turun app Speedy Car Wash dari Google Play, App Store atau sebagai APK Android terus",
    posterAlt:
      "Poster App Speedy Car Wash 2.0 dengan ciri baru: diskaun, bonus tambah nilai, baucer percuma, referral, cash back, misi, tier benefit dan spin wheel",
    memberPrices: "Lihat harga ahli",
    benefits: [
      {
        title: "Free Cucian Biasa",
        text: "Pengguna yang membuat tambah nilai kali pertama dengan minimum RM10 akan mendapat 1 cucian biasa secara percuma!",
      },
      { title: "Bonus Tambah Nilai", text: "Nikmati bonus top up tambahan apabila promosi bermusim (seasonal) ditawarkan." },
      { title: "Referral RM5", text: "Jemput rakan melalui Referral QR dan anda berdua dapat voucher RM5!" },
      { title: "Diskaun Servis & Produk", text: "Nikmati diskaun untuk servis dan produk terpilih." },
      {
        title: "Sistem Mata Ganjaran",
        text: "Setiap ringgit yang anda belanja mengumpul mata. Makin tinggi tier, makin banyak mata.",
        chips: "points",
      },
      { title: "Tebus dengan Points", text: "Gunakan points untuk tebus servis atau produk terpilih." },
      {
        title: "Birthday Reward",
        text: "Nikmati ganjaran khas sempena hari lahir. Jangan lupa kemas kini tarikh lahir anda dalam app!",
      },
      { title: "Missions", text: "Selesaikan misi dan nikmati lebih banyak rewards!" },
      { title: "Cash Back", text: "Nikmati cash back mengikut tier anda.", chips: "cashback" },
      { title: "Daily Check-In", text: "Check-in setiap hari untuk kumpul points dan tebus rewards!" },
      {
        title: "Tier Benefit",
        text: "Naikkan tier untuk nikmati lebih banyak keistimewaan. Lihat perbandingan penuh di bawah.",
      },
      {
        title: "Spin Wheel",
        text: "Berbelanja RM10 ke atas melalui app = 1 spin percuma untuk peringkat Silver, Gold dan Platinum, atau gunakan 150 points untuk 1 spin. Cuba nasib dan menangi baucer menarik!",
      },
      {
        title: "Diskaun Member di Kedai Lain",
        text: "Nikmati diskaun dan keistimewaan daripada kedai rakan Speedy terpilih.",
      },
    ] as Benefit[],
  },
  zh: {
    eyebrow: "Speedy Car Wash 应用 2.0",
    title: "更多省钱方式。",
    intro: "累积积分、赚取现金回赠、兑换奖励，首次充值 RM10 即送一次免费普通洗车。",
    appStore: "在 App Store 下载",
    playStore: "在 Google Play 获取",
    huawei: "华为手机：下载 APK",
    offerTitle: "免费礼券！",
    offerText: "首次充值至少 RM10，即可免费获得 1 次普通洗车。",
    benefitsEyebrow: "应用优势",
    benefitsTitle: "使用 Speedy 应用的 13 个理由",
    benefitsIntro: "一个应用全搞定：省钱、累积、兑换。",
    tierEyebrow: "等级权益",
    tierTitle: "升级越高，赚得越多",
    tierIntro: "等级越高，获得的积分和现金回赠越多。",
    tierCaption: "Speedy Car Wash 应用等级对比",
    cols: { tier: "等级", points: "奖励积分", cashback: "现金回赠", spin: "幸运转盘" },
    pointsFmt: (p: string) => `RM1 = ${p} 积分`,
    spinYes: "1 次免费转盘",
    tierNote: "幸运转盘：在应用内消费 RM10 或以上即可。也可以用 150 积分换 1 次转盘。",
    downloadEyebrow: "立即下载",
    downloadTitle: "下载 Speedy 应用",
    scan: "在电脑上？请用手机扫描二维码。",
    qrAlt: "用于从 Google Play、App Store 下载 Speedy Car Wash 应用，或直接下载安卓 APK 的二维码",
    posterAlt:
      "Speedy Car Wash 应用 2.0 海报，新功能包括：折扣、充值奖励、免费礼券、推荐奖励、现金回赠、任务、等级权益与幸运转盘",
    memberPrices: "查看会员价",
    benefits: [
      { title: "免费普通洗车", text: "首次充值至少 RM10，即可免费获得 1 次普通洗车！" },
      { title: "充值奖励", text: "季节性促销期间，充值可获得额外奖励。" },
      { title: "推荐奖励 RM5", text: "用您的推荐二维码邀请朋友，你们双方都能获得 RM5 礼券！" },
      { title: "服务与产品折扣", text: "部分服务与产品享有折扣。" },
      {
        title: "奖励积分",
        text: "每消费一令吉即可累积积分。等级越高，积分越多。",
        chips: "points",
      },
      { title: "积分兑换", text: "用积分兑换指定的服务或产品。" },
      {
        title: "生日奖励",
        text: "生日当天享有专属奖励。别忘了在应用中更新您的出生日期！",
      },
      { title: "任务", text: "完成任务，赢取更多奖励！" },
      { title: "现金回赠", text: "按您的等级赚取现金回赠。", chips: "cashback" },
      { title: "每日签到", text: "每天签到，累积积分并兑换奖励！" },
      {
        title: "等级权益",
        text: "提升等级，解锁更多优惠。完整对比见下方。",
      },
      {
        title: "幸运转盘",
        text: "Silver、Gold 和 Platinum 会员在应用内消费 RM10 或以上可获 1 次免费转盘，也可以用 150 积分换 1 次。试试手气，赢取超值礼券！",
      },
      {
        title: "合作商家会员折扣",
        text: "在 Speedy 指定的合作商家享受折扣与优惠。",
      },
    ] as Benefit[],
  },
} as const;

export async function AppPage({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const { settings } = await getContent();
  const appStore = settings.appStoreUrl ?? APP_STORE;
  const playStore = settings.playStoreUrl ?? GOOGLE_PLAY;

  const chipsFor = (kind: Benefit["chips"]) => {
    if (kind === "points") return TIERS.map((t) => `${t.name}: ${c.pointsFmt(t.points)}`);
    if (kind === "cashback") return TIERS.filter((t) => t.cashback).map((t) => `${t.name}: ${t.cashback}`);
    return undefined;
  };

  return (
    <div lang={lang === "zh" ? "zh-Hans" : undefined}>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro}>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href={appStore} variant="sun" icon={<Download aria-hidden className="size-5" />}>
            {c.appStore}
          </Button>
          <Button href={playStore} variant="ghost" icon={<Download aria-hidden className="size-5" />}>
            {c.playStore}
          </Button>
          <Button href={HUAWEI_APK} variant="ghost" icon={<Download aria-hidden className="size-5" />}>
            {c.huawei}
          </Button>
        </div>
      </PageHero>

      {/* The headline offer */}
      <section className="ground-sun py-14 sm:py-16 md:py-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-4 sm:px-6 md:flex-row md:items-center md:gap-10">
          <span className="inline-flex size-20 shrink-0 items-center justify-center rounded-full bg-brand-ink text-sun md:size-28">
            <Gift className="size-10 md:size-14" aria-hidden />
          </span>
          <div>
            <h2 className="text-5xl sm:text-6xl md:text-7xl">{c.offerTitle}</h2>
            <p className="mt-3 max-w-[56ch] text-lg font-bold md:text-xl">{c.offerText}</p>
          </div>
        </div>
      </section>

      <Section tone="white" eyebrow={c.benefitsEyebrow} title={c.benefitsTitle} intro={c.benefitsIntro}>
        <Reveal as="ul" className="grid list-none gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {c.benefits.map((b, i) => {
            const Icon = ICONS[i];
            const chips = chipsFor(b.chips);
            return (
              <li
                key={b.title}
                data-reveal
                className="relative flex flex-col rounded-(--radius-card) border border-brand-line bg-white p-6 shadow-card"
              >
                <span className="num absolute right-5 top-4 font-display text-5xl font-black italic leading-none text-brand-soft">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="inline-flex size-16 items-center justify-center rounded-full border-[3px] border-rain-red bg-sun text-brand-ink">
                  <Icon className="size-8" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-3xl font-extrabold italic leading-none text-brand-ink">
                  {b.title}
                </h3>
                <p className="mt-2 text-base text-muted">{b.text}</p>
                {chips && (
                  <ul className="mt-4 flex list-none flex-wrap gap-2">
                    {chips.map((chip) => (
                      <li
                        key={chip}
                        className="rounded-full bg-brand-soft px-3 py-1 text-sm font-bold text-brand-deep"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </Reveal>
      </Section>

      <Section tone="deep" eyebrow={c.tierEyebrow} title={c.tierTitle} intro={c.tierIntro}>
        <Reveal className="overflow-x-auto">
          <table data-reveal className="w-full min-w-[34rem] border-collapse text-left">
            <caption className="sr-only">{c.tierCaption}</caption>
            <thead>
              <tr className="border-b-[3px] border-dashed border-white/30 text-sm font-extrabold uppercase tracking-[0.14em] text-sun">
                <th scope="col" className="py-3 pr-4">{c.cols.tier}</th>
                <th scope="col" className="py-3 pr-4">{c.cols.points}</th>
                <th scope="col" className="py-3 pr-4">{c.cols.cashback}</th>
                <th scope="col" className="py-3">{c.cols.spin}</th>
              </tr>
            </thead>
            <tbody>
              {TIERS.map((t) => (
                <tr
                  key={t.name}
                  className={`border-b border-white/15 text-lg ${
                    t.name === "Platinum" ? "bg-white/10 font-bold" : ""
                  }`}
                >
                  <th scope="row" className="py-4 pl-3 pr-4 font-display text-3xl font-extrabold italic">
                    {t.name}
                  </th>
                  <td className="py-4 pr-4">{c.pointsFmt(t.points)}</td>
                  <td className="py-4 pr-4">{t.cashback ?? "—"}</td>
                  <td className="py-4">{t.spin ? c.spinYes : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm text-white/70">{c.tierNote}</p>
          <div className="mt-6">
            <Button href="/promotion/" variant="ghost">
              {c.memberPrices}
            </Button>
          </div>
        </Reveal>
      </Section>

      <Section tone="soft" eyebrow={c.downloadEyebrow} title={c.downloadTitle}>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div className="space-y-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={appStore} variant="brand" icon={<Download aria-hidden className="size-5" />}>
                App Store
              </Button>
              <Button href={playStore} variant="brand" icon={<Download aria-hidden className="size-5" />}>
                Google Play
              </Button>
              <Button href={HUAWEI_APK} variant="brand" icon={<Download aria-hidden className="size-5" />}>
                {c.huawei}
              </Button>
            </div>
            <div>
              <p className="mb-3 text-base font-bold text-muted">{c.scan}</p>
              <div className="relative aspect-[16/9] w-full max-w-xl overflow-hidden rounded-(--radius-card) border-[6px] border-white bg-white shadow-lift">
                <Image
                  src={img("promo-app")}
                  alt={c.qrAlt}
                  fill
                  sizes="(min-width: 1024px) 576px, 100vw"
                  quality={90}
                  className="object-contain"
                />
              </div>
            </div>
          </div>
          <div className="relative mx-auto aspect-[1/2] w-full max-w-72 rotate-2 overflow-hidden rounded-(--radius-card) border-[6px] border-white bg-white shadow-lift">
            <Image
              src={img("app-poster")}
              alt={c.posterAlt}
              fill
              sizes="288px"
              quality={90}
              className="object-cover"
            />
          </div>
        </div>
      </Section>
    </div>
  );
}
