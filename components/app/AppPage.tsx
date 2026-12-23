// The Speedy app page, shared by the English (/mobile-app/), Malay (/ms/aplikasi/) and Chinese (/zh/mobile-app/) routes.
// All copy lives in COPY below so the two languages stay in step.
import Image from "next/image";
import { Download, Gift } from "lucide-react";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";
import { faqSchema, mobileAppSchema, type Lang } from "@/lib/seo";
import { localHref } from "@/lib/lang-path";
import { BenefitGrid, type Benefit, type Tier } from "@/components/app/BenefitGrid";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { QA } from "@/components/seo/QA";
import { Section } from "@/components/ui/Section";

// Same store links as the /app/ redirect. Settings can override them later.
const APP_STORE = "https://apps.apple.com/my/app/speedy-car-wash/id1565298898";
const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=my.trilobyte.speedycarwash";

// Direct Android APK for Huawei phones, which have no Google Play. Same file as the QR code.
const HUAWEI_APK = "https://drive.google.com/file/d/1zJHCP7V2m4rQSIy6U3oC-ukzJKH9UvvY/view";

const TIERS: Tier[] = [
  { name: "Basic", points: "0.5", cashback: null, spin: false },
  { name: "Silver", points: "1", cashback: "1%", spin: true },
  { name: "Gold", points: "1", cashback: "2%", spin: true },
  { name: "Platinum", points: "2", cashback: "3%", spin: true },
];

const COPY = {
  en: {
    eyebrow: "Speedy Car Wash App 2.0",
    title: "More ways to save.",
    intro:
      "The Speedy Car Wash app is free for iPhone and Android. It gives you reward points, cash back, vouchers and member prices, plus a free Normal Wash when you top up at least RM10 for the first time. You can also use it to pay.",
    faqTitle: "Questions about the app",
    faq: [
      { q: "Is the Speedy app free?", a: "Yes. It is free to download from the App Store and Google Play. Huawei phones can use the APK download on this page." },
      { q: "How do I get the free wash?", a: "Download the app and top up at least RM10 for the first time. You get 1 Normal Wash free." },
      { q: "Where can I top up?", a: "At any Speedy outlet, or online. Online top-up also accepts cards." },
      { q: "Can I pay with the app?", a: "Yes. The Speedy app is one of the ways to pay, along with cash, QR payment and e-wallets such as Shopee and Grab." },
      { q: "What do I get as a member?", a: "Reward points on what you spend, cash back by tier, vouchers and member prices on selected services and products." },
    ],
    appStore: "Download on the App Store",
    playStore: "Get it on Google Play",
    highlights: { free: "Free!", freeTag: "New user offer", upTo: "Up to", each: "voucher each" },
    joinCta: "Download the app and claim yours",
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
      "App Speedy Car Wash percuma untuk iPhone dan Android. Anda dapat mata ganjaran, cash back, baucer dan harga ahli, serta satu cucian biasa percuma bila tambah nilai pertama sekurang-kurangnya RM10. Anda juga boleh bayar guna app.",
    faqTitle: "Soalan tentang app",
    faq: [
      { q: "App Speedy percuma ke?", a: "Ya. Boleh muat turun percuma dari App Store dan Google Play. Telefon Huawei boleh guna muat turun APK di halaman ini." },
      { q: "Macam mana nak dapat cucian percuma?", a: "Muat turun app dan tambah nilai pertama sekurang-kurangnya RM10. Anda dapat 1 cucian biasa percuma." },
      { q: "Di mana boleh tambah nilai?", a: "Di semua cawangan Speedy, atau secara online. Tambah nilai online juga menerima kad." },
      { q: "Boleh bayar guna app?", a: "Boleh. App Speedy ialah salah satu cara bayaran, selain tunai, bayaran QR dan e-wallet seperti Shopee dan Grab." },
      { q: "Ahli dapat apa?", a: "Mata ganjaran daripada perbelanjaan, cash back mengikut tier, baucer dan harga ahli untuk servis dan produk terpilih." },
    ],
    appStore: "Muat turun di App Store",
    playStore: "Dapatkan di Google Play",
    highlights: { free: "Percuma!", freeTag: "Tawaran pengguna baharu", upTo: "Sehingga", each: "voucher seorang" },
    joinCta: "Download app dan tebus sekarang",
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
    intro: "Speedy Car Wash 应用可在 iPhone 和安卓手机免费下载。您可获得奖励积分、现金回赠、礼券和会员价，首次充值至少 RM10 还可获得一次免费普通洗车，也可以用应用付款。",
    faqTitle: "应用常见问题",
    faq: [
      { q: "Speedy 应用免费吗？", a: "是的。可从 App Store 和 Google Play 免费下载。华为手机可使用本页的 APK 下载。" },
      { q: "如何获得免费洗车？", a: "下载应用，首次充值至少 RM10，即可免费获得 1 次普通洗车。" },
      { q: "在哪里充值？", a: "可在任何 Speedy 分店充值，也可以网上充值。网上充值也接受银行卡。" },
      { q: "可以用应用付款吗？", a: "可以。Speedy 应用是付款方式之一，另有现金、二维码付款，以及 Shopee、Grab 等电子钱包。" },
      { q: "会员有什么好处？", a: "消费可累积奖励积分，按等级享现金回赠，还有礼券以及部分服务与产品的会员价。" },
    ],
    appStore: "在 App Store 下载",
    playStore: "在 Google Play 获取",
    highlights: { free: "免费！", freeTag: "新用户优惠", upTo: "高达", each: "双方各得礼券" },
    joinCta: "下载应用，立即领取",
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

  return (
    <div lang={lang === "zh" ? "zh-Hans" : undefined}>
      <JsonLd data={[mobileAppSchema([appStore, playStore]), faqSchema([...c.faq])]} />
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

      <Section tone="soft" eyebrow={c.benefitsEyebrow} title={c.benefitsTitle} intro={c.benefitsIntro}>
        <BenefitGrid
          benefits={c.benefits}
          tiers={TIERS}
          highlights={c.highlights}
          pointsFmt={c.pointsFmt}
        />
        <div className="mt-10 flex justify-center">
          <Button href="#download" variant="brand" icon={<Download aria-hidden className="size-5" />}>
            {c.joinCta}
          </Button>
        </div>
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
            <Button href={localHref(lang, "/promotion/")} variant="ghost">
              {c.memberPrices}
            </Button>
          </div>
        </Reveal>
      </Section>

      <Section tone="white">
        <QA title={c.faqTitle} items={[...c.faq]} />
      </Section>

      <Section id="download" tone="soft" eyebrow={c.downloadEyebrow} title={c.downloadTitle}>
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
