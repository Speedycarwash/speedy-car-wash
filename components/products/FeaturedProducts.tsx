// "Featured products" block on the three price pages (via PriceBody): Motto car mats, Dr Fresh,
// car batteries and anti-bacteria fogging.
// Prices come from the content data; the wording only repeats what the price list and FAQ say.
import Image from "next/image";
import { Bug, Check, CloudFog, CreditCard, MessageCircle, Palette, Phone, SprayCan, Truck } from "lucide-react";
import { CallChooser } from "@/components/layout/CallChooser";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { img } from "@/lib/images";
import { callLines } from "@/lib/phones";
import type { Lang } from "@/lib/seo";
import type { Outlet, Promotion, Settings } from "@/lib/types";

const BRANDS = ["Yokohama", "Yoko", "Yokobatt", "Yokogrid", "Amaron"];
const PAY_LATER = ["Atome", "GrabPay Later", "Shopee PayLater"];

const COPY = {
  en: {
    eyebrow: "Featured products & services",
    title: "More than a wash",
    intro: "Pick these up from Speedy and keep your car clean, fresh and ready to start.",
    pay: {
      title: "Pay in instalments",
      more: "& more",
      note: "Subject to the provider's terms and approval. Ask us on WhatsApp.",
    },
    mat: {
      title: "Motto car mats",
      hook: "Why choose Motto mats?",
      points: [
        "Heat resistant",
        "Sound insulating",
        "Waterproof",
        "Scratch resistant",
        "Anti-odour",
        "Non-slip",
        "Easy to clean",
        "SGS certified",
        "Latest technology from Japan",
        "Precise cut for all car types",
        "High quality material, safe to use",
        "Free from formaldehyde and toxins",
      ],
      custom: "Custom made: pick your colour",
      customText: "Choose the colour you like to match your car.",
      from: "Starting from as low as",
      price: "Final price depends on your car model",
      ask: "Get my price on WhatsApp",
      message: "Hi Speedy, I would like a price for Motto car mats. My car model is: \nPreferred colour: ",
      alt: "Motto car mats fitted in a car, with a list of their benefits",
    },
    fog: {
      title: "Anti-bacteria fogging",
      hook: "Musty smell that keeps coming back?",
      points: ["Kills 99.9% of bacteria", "Helps purify the air in your car", "Helps remove bad odours"],
      small: "Small car",
      big: "Big car",
      ask: "Ask on WhatsApp",
      message: "Hi Speedy, I would like to ask about anti-bacteria fogging. My car model is: ",
      alt: "Anti-bacteria fog filling the inside of a car",
    },
    fresh: {
      hook: "Cockroaches or a musty smell in the car?",
      points: ["Repels and kills small insects such as cockroaches and ants", "Kills bacteria and germs", "Freshens the air in your car and home", "Removes unpleasant odours"],
      normal: "Normal price",
      member: "App member",
      save: "Save RM",
      order: "Order on WhatsApp",
      message: "Hi Speedy, I would like to order Dr Fresh.",
      alt: "Dr Fresh insect and anti-bacterial spray poster",
    },
    battery: {
      title: "Car battery",
      alt: "Poster of car batteries: Yoko, Yokobatt, Yokogrid, Yokohama EFB Advance and Amaron Go",
      service: "We deliver and install at your location",
      area: "Kota Kinabalu area",
      hook: "Engine slow to start? Time to check your battery.",
      brandsLabel: "Brands we carry",
      price: "Call or WhatsApp for the price",
      ask: "Ask on WhatsApp",
      call: "Call an outlet",
      message: "Hi Speedy, I would like to ask about a car battery. My car model is: \nMy location: ",
    },
  },
  ms: {
    eyebrow: "Produk & servis pilihan",
    title: "Bukan sekadar cuci kereta",
    intro: "Dapatkan di Speedy supaya kereta anda kekal bersih, segar dan sedia dihidupkan.",
    pay: {
      title: "Boleh bayar secara ansuran",
      more: "& lain-lain",
      note: "Tertakluk kepada terma dan kelulusan penyedia. Tanya kami di WhatsApp.",
    },
    mat: {
      title: "Karpet Motto",
      hook: "Kenapa pilih karpet Motto?",
      points: [
        "Tahan haba",
        "Kalis bunyi",
        "Kalis air",
        "Anti-calar",
        "Anti-bau",
        "Anti-gelincir",
        "Mudah dibersihkan",
        "Mempunyai sijil SGS",
        "Teknologi terkini dari Jepun",
        "Potongan sempurna untuk semua jenis kereta",
        "Material berkualiti tinggi dan selamat digunakan",
        "Bebas formaldehid dan toksik",
      ],
      custom: "Custom: pilih warna anda",
      customText: "Pilih warna kegemaran anda supaya padan dengan kereta.",
      from: "Harga bermula serendah",
      price: "Harga akhir mengikut jenis kereta",
      ask: "Tanya harga di WhatsApp",
      message: "Hai Speedy, saya nak tanya harga karpet Motto. Model kereta saya: \nWarna pilihan: ",
      alt: "Karpet Motto dipasang dalam kereta, bersama senarai kelebihannya",
    },
    fog: {
      title: "Fogging anti bakteria",
      hook: "Bau hapak asyik datang balik?",
      points: ["Membunuh 99.9% bakteria", "Membantu membersihkan udara dalam kereta", "Membantu hilangkan bau busuk"],
      small: "Kereta kecil",
      big: "Kereta besar",
      ask: "Tanya di WhatsApp",
      message: "Hai Speedy, saya nak tanya pasal fogging anti bakteria. Model kereta saya: ",
      alt: "Kabus fogging anti bakteria memenuhi bahagian dalam kereta",
    },
    fresh: {
      hook: "Ada lipas atau bau hapak dalam kereta?",
      points: ["Menghalau & membasmi serangga kecil seperti lipas dan semut", "Membasmi bakteria & kuman", "Menyegarkan udara dalam kenderaan & kediaman", "Menghilangkan bau kurang menyenangkan"],
      normal: "Harga biasa",
      member: "Member app",
      save: "Jimat RM",
      order: "Order di WhatsApp",
      message: "Hai Speedy, saya nak order Dr Fresh.",
      alt: "Poster Dr Fresh pembasmi lipas dan serangga",
    },
    battery: {
      title: "Bateri kereta",
      alt: "Poster bateri kereta: Yoko, Yokobatt, Yokogrid, Yokohama EFB Advance dan Amaron Go",
      service: "Kami hantar & pasang di lokasi anda",
      area: "Kawasan Kota Kinabalu",
      hook: "Enjin lambat hidup? Masa untuk periksa bateri.",
      brandsLabel: "Jenama yang kami ada",
      price: "Telefon atau WhatsApp untuk harga",
      ask: "Tanya di WhatsApp",
      call: "Telefon cawangan",
      message: "Hai Speedy, saya nak tanya pasal bateri kereta. Model kereta saya: \nLokasi saya: ",
    },
  },
  zh: {
    eyebrow: "精选产品与服务",
    title: "不只是洗车",
    intro: "在 Speedy 选购，让您的爱车保持干净清新、随时启动。",
    pay: {
      title: "支持分期付款",
      more: "等",
      note: "须符合服务商条款并通过审核。详情请 WhatsApp 咨询。",
    },
    mat: {
      title: "Motto 汽车脚垫",
      hook: "为什么选择 Motto 脚垫？",
      points: [
        "耐高温",
        "隔音",
        "防水",
        "防刮",
        "防异味",
        "防滑",
        "易清洁",
        "通过 SGS 认证",
        "日本最新技术",
        "精准剪裁，适合各种车型",
        "优质材料，使用安全",
        "不含甲醛与有毒物质",
      ],
      custom: "专属定制：颜色任您选",
      customText: "挑选您喜欢的颜色，与爱车完美搭配。",
      from: "价格低至",
      price: "最终价格按车型而定",
      ask: "WhatsApp 询价",
      message: "您好 Speedy，我想了解 Motto 汽车脚垫的价格。我的车型是：\n喜欢的颜色：",
      alt: "安装在车内的 Motto 汽车脚垫及其优点列表",
    },
    fog: {
      title: "抗菌雾化消毒",
      hook: "车内霉味总是挥之不去？",
      points: ["杀灭 99.9% 细菌", "帮助净化车内空气", "帮助去除异味"],
      small: "小型车",
      big: "大型车",
      ask: "WhatsApp 咨询",
      message: "您好 Speedy，我想咨询抗菌雾化消毒。我的车型是：",
      alt: "抗菌雾气充满车内",
    },
    fresh: {
      hook: "车里有蟑螂或霉味？",
      points: ["驱赶并杀灭蟑螂、蚂蚁等小昆虫", "杀灭细菌与病菌", "清新车内与家中空气", "去除难闻异味"],
      normal: "原价",
      member: "应用会员价",
      save: "节省 RM",
      order: "WhatsApp 订购",
      message: "您好 Speedy，我想订购 Dr Fresh。",
      alt: "Dr Fresh 驱虫抗菌喷雾海报",
    },
    battery: {
      title: "汽车电池",
      alt: "汽车电池海报：Yoko、Yokobatt、Yokogrid、Yokohama EFB Advance 与 Amaron Go",
      service: "送货上门并安装",
      area: "亚庇地区",
      hook: "引擎启动缓慢？该检查电池了。",
      brandsLabel: "我们有售的品牌",
      price: "价格请来电或 WhatsApp 咨询",
      ask: "WhatsApp 咨询",
      call: "致电分店",
      message: "您好 Speedy，我想咨询汽车电池。我的车型是：\n我的位置：",
    },
  },
} as const;

const amount = (price: string) => Number(price.replace(/[^\d.]/g, ""));

function PayLater({ title, more, note }: { title: string; more: string; note: string }) {
  return (
    <div className="mt-5 rounded-2xl bg-white p-4 text-brand-ink">
      <p className="flex items-center gap-2 text-lg font-extrabold leading-snug">
        <CreditCard aria-hidden className="size-5 shrink-0 text-brand" />
        {title}
      </p>
      <ul className="mt-3 flex flex-wrap items-center gap-2">
        {PAY_LATER.map((name) => (
          <li key={name} className="rounded-full bg-sun px-3.5 py-1.5 text-sm font-extrabold">
            {name}
          </li>
        ))}
        <li className="px-1 text-sm font-bold">{more}</li>
      </ul>
      <p className="mt-3 text-sm font-semibold text-muted">{note}</p>
    </div>
  );
}

export function FeaturedProducts({
  lang,
  promotions,
  outlets,
  settings,
}: {
  lang: Lang;
  promotions: Promotion[];
  outlets: Outlet[];
  settings: Settings;
}) {
  const c = COPY[lang];
  const promo = promotions.find((p) => p.id === "product-dr-fresh");
  const normal = promo?.normalPrice ?? "RM42";
  const member = promo?.memberPrice ?? "RM35";
  const saving = amount(normal) - amount(member);
  const fogPrices = (
    [
      { id: "service-anti-bacteria-fogging-small-car", label: c.fog.small, normal: "RM25", member: "RM20" },
      { id: "service-anti-bacteria-fogging-big-car", label: c.fog.big, normal: "RM30", member: "RM25" },
    ] as const
  ).map((f) => {
    const row = promotions.find((p) => p.id === f.id);
    return { label: f.label, normal: row?.normalPrice ?? f.normal, member: row?.memberPrice ?? f.member };
  });
  const whatsapp = (text: string) => `${settings.whatsappUrl}?text=${encodeURIComponent(text)}`;

  return (
    <div id="products" className="scroll-mt-20" lang={lang === "zh" ? "zh-Hans" : lang}>
      <Section tone="soft" eyebrow={c.eyebrow} title={c.title} intro={c.intro}>
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="grid overflow-hidden rounded-(--radius-card) bg-night text-white shadow-lift md:grid-cols-[2fr_3fr] lg:col-span-2">
            <a
              href={img("product-motto")}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-[1414/2000] self-center"
            >
              <Image
                src={img("product-motto")}
                alt={c.mat.alt}
                fill
                sizes="(min-width: 1024px) 440px, (min-width: 768px) 40vw, 100vw"
                quality={90}
                className="object-cover"
              />
            </a>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <p className="text-sm font-bold uppercase tracking-wider text-sun">{c.mat.hook}</p>
              <h3 className="mt-3 text-5xl sm:text-6xl">{c.mat.title}</h3>
              <div className="mt-5 flex items-center gap-4 rounded-2xl bg-white p-4 text-brand-ink">
                <span className="rainbow-gradient inline-flex size-12 shrink-0 items-center justify-center rounded-full">
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-white">
                    <Palette aria-hidden className="size-5" />
                  </span>
                </span>
                <p>
                  <span className="block text-lg font-extrabold leading-snug">{c.mat.custom}</span>
                  <span className="block text-sm font-semibold text-muted">{c.mat.customText}</span>
                </p>
              </div>
              <ul className="mt-6 grid grid-cols-2 gap-2 sm:gap-3">
                {c.mat.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 rounded-2xl bg-white/10 px-3 py-2.5 text-sm font-semibold sm:gap-3 sm:px-4 sm:py-3 sm:text-base">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-success">
                      <Check aria-hidden className="size-3.5" strokeWidth={3} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm font-bold uppercase tracking-wider text-white/75">{c.mat.from}</p>
              <p className="font-display text-7xl font-black italic leading-none text-sun">RM388</p>
              <p className="mt-2 text-sm text-white/75">{c.mat.price}</p>
              <PayLater {...c.pay} />
              <div className="mt-5">
                <Button
                  href={whatsapp(c.mat.message)}
                  variant="sun"
                  icon={<MessageCircle aria-hidden className="size-5" />}
                >
                  {c.mat.ask}
                </Button>
              </div>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-(--radius-card) bg-brand-ink text-white shadow-lift md:grid-cols-2 lg:col-span-2">
            <a
              href={img("product-dr-fresh-poster")}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-square self-center"
            >
              <Image
                src={img("product-dr-fresh-poster")}
                alt={c.fresh.alt}
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                quality={90}
                className="object-cover"
              />
            </a>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <p className="flex items-center gap-2 text-sm font-bold text-sun">
                <Bug aria-hidden className="size-5" />
                {c.fresh.hook}
              </p>
              <h3 className="mt-3 flex items-center gap-3 text-5xl">
                <SprayCan aria-hidden className="size-9 text-sun" />
                Dr Fresh
              </h3>
              <ul className="mt-4 space-y-2">
                {c.fresh.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-sun" />
                    {point}
                  </li>
                ))}
              </ul>
              <dl className="mt-6 flex flex-wrap items-end gap-x-8 gap-y-3">
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-white/70">{c.fresh.normal}</dt>
                  <dd className="font-display text-3xl font-bold italic text-white/80">{normal}</dd>
                </div>
                <div>
                  <dt className="text-xs font-bold uppercase tracking-wider text-sun">{c.fresh.member}</dt>
                  <dd className="font-display text-6xl font-black italic leading-none text-sun">{member}</dd>
                </div>
                {saving > 0 && (
                  <div className="bevel rotate-3 rounded-lg bg-sun px-3 py-1.5 text-sm font-extrabold uppercase text-brand-ink">
                    {c.fresh.save}
                    {saving}
                  </div>
                )}
              </dl>
              <div className="pt-6">
                <Button
                  href={whatsapp(c.fresh.message)}
                  variant="sun"
                  icon={<MessageCircle aria-hidden className="size-5" />}
                >
                  {c.fresh.order}
                </Button>
              </div>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-(--radius-card) bg-brand text-white shadow-lift md:grid-cols-2 lg:col-span-2">
            <a
              href={img("product-battery-poster")}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block aspect-square self-center"
            >
              <Image
                src={img("product-battery-poster")}
                alt={c.battery.alt}
                fill
                sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw"
                quality={90}
                className="object-cover"
              />
            </a>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <p className="text-sm font-bold text-sun">{c.battery.hook}</p>
              <h3 className="mt-3 text-5xl">{c.battery.title}</h3>
              <div className="mt-4 flex items-center gap-4 rounded-2xl bg-white p-4 text-brand-ink">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-rain-red text-white">
                  <Truck aria-hidden className="size-6" />
                </span>
                <p>
                  <span className="block text-lg font-extrabold leading-snug">{c.battery.service}</span>
                  <span className="block text-sm font-semibold text-muted">{c.battery.area}</span>
                </p>
              </div>
              <p className="mt-4">
                {c.battery.brandsLabel}: {BRANDS.join(", ")}.
              </p>
              <p className="mt-4 text-2xl font-bold text-sun">{c.battery.price}</p>
              <PayLater {...c.pay} />
              <div className="flex flex-col gap-3 pt-6 sm:flex-row sm:flex-wrap">
                <Button
                  href={whatsapp(c.battery.message)}
                  variant="sun"
                  icon={<MessageCircle aria-hidden className="size-5" />}
                >
                  {c.battery.ask}
                </Button>
                <CallChooser
                  lines={callLines(outlets)}
                  support={{ display: settings.whatsappDisplay, url: settings.whatsappUrl }}
                  className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-white/70 px-6 font-bold text-white transition-colors hover:bg-white hover:text-brand-deep"
                >
                  <Phone aria-hidden className="size-5" />
                  {c.battery.call}
                </CallChooser>
              </div>
            </div>
          </article>

          <article className="grid overflow-hidden rounded-(--radius-card) bg-night text-white shadow-lift md:grid-cols-2 lg:col-span-2">
            <div className="relative aspect-square overflow-hidden md:aspect-auto md:min-h-96">
              <Image
                src={img("svc-anti-bacteria")}
                alt={c.fog.alt}
                fill
                sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 100vw"
                quality={90}
                className="scale-[1.12] object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
              <p className="flex items-center gap-2 text-sm font-bold text-sun">
                <CloudFog aria-hidden className="size-5" />
                {c.fog.hook}
              </p>
              <h3 className="mt-3 text-5xl">{c.fog.title}</h3>
              <ul className="mt-4 space-y-2">
                {c.fog.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-sun" />
                    {point}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 grid grid-cols-2 gap-3">
                {fogPrices.map((f) => (
                  <li key={f.label} className="rounded-2xl bg-white/10 p-4">
                    <p className="font-bold">{f.label}</p>
                    <p className="mt-2 text-sm text-white/75">
                      {c.fresh.normal}: {f.normal}
                    </p>
                    <p className="mt-2 text-xs font-bold uppercase tracking-wider text-sun">{c.fresh.member}</p>
                    <p className="font-display text-5xl font-black italic leading-none text-sun">{f.member}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <Button
                  href={whatsapp(c.fog.message)}
                  variant="sun"
                  icon={<MessageCircle aria-hidden className="size-5" />}
                >
                  {c.fog.ask}
                </Button>
              </div>
            </div>
          </article>
        </div>
      </Section>
    </div>
  );
}
