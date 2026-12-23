// Everything under the hero on the three price pages, so EN, BM and 中文 share one design:
// size guide, featured products, receipt-style price list, service guide, closing call to action.
import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";
import { CategoryNav } from "@/components/pricing/CategoryNav";
import { PriceGroup } from "@/components/pricing/PriceGroup";
import { SizeGuide } from "@/components/pricing/SizeGuide";
import { FeaturedProducts } from "@/components/products/FeaturedProducts";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";
import { callLines } from "@/lib/phones";
import type { Lang } from "@/lib/seo";
import { localHref } from "@/lib/lang-path";
import type { PriceCategory } from "@/lib/types";
import { SERVICE_PAGES, servicePath } from "@/lib/service-pages";

const CATEGORIES: PriceCategory[] = ["car-wash", "vacuum", "motor", "add-on", "other", "retail", "battery"];

const NAMES_MS: Record<string, string> = {
  "normal-wash-small-car": "Cuci Biasa Kereta Kecil",
  "normal-wash-big-car": "Cuci Biasa Kereta Besar",
  "machine-wash-only-small-car": "Cuci Mesin Sahaja (Kereta Kecil)",
  "machine-wash-only-big-car": "Cuci Mesin Sahaja (Kereta Besar)",
  "high-roof-van-normal-shampoo": "Van Bumbung Tinggi (Syampu Biasa)",
  "high-roof-van-colour-shampoo": "Van Bumbung Tinggi (Syampu Warna)",
  "rainbow-wash-small-car": "Cuci Pelangi Kereta Kecil",
  "rainbow-wash-big-car": "Cuci Pelangi Kereta Besar",
  "wash-motor-normal-shampoo": "Cuci Motosikal (Syampu Biasa)",
  "wash-motor-colour-shampoo": "Cuci Motosikal (Syampu Warna)",
  "vacuum-small-car": "Vakum Kereta Kecil",
  "vacuum-big-car": "Vakum Kereta Besar",
  "clean-carpet": "Cuci Karpet",
  "water-coating-small-car": "Water Coating Kereta Kecil",
  "water-coating-big-car": "Water Coating Kereta Besar",
  "wax-tyre-small-car": "Lilin Tayar Kereta Kecil",
  "wax-tyre-big-car": "Lilin Tayar Kereta Besar",
  "polish-body": "Gilap Badan (Polish Body)",
  "wax-body": "Lilin Badan (Wax Body)",
  "anti-bacteria-fogging": "Anti Bakteria (Fogging)",
  "wash-cushion": "Cuci Kusyen",
  "polish-glass-coating-windscreen": "Gilap & Salutan Kaca (Cermin Depan Sahaja)",
  "polish-glass-coating-all": "Gilap & Salutan Kaca (Semua Cermin)",
  "gtm-windscreen-cleaner": "Pencuci Cermin Depan GTM",
  perfume: "Pewangi Kereta",
  "dr-fresh": "Dr Fresh (Pembunuh lipas, serangga dan bakteria)",
  "silicone-coated-wiper": "Wiper Bersalut Silikon",
  "microfiber-towel": "Tuala Mikrofiber",
  "car-battery": "Bateri Yokohama, Yoko, Yokobatt, Yokogrid & Amaron",
};

/** Translate the words around the amount ("from RM50 onwards"); the RM figure is never touched. */
function priceMs(price: string): string {
  if (/call to enquire/i.test(price)) return "Telefon untuk bertanya";
  return price
    .replace(/\bfrom\b/i, "dari")
    .replace(/\bonwards\b/i, "ke atas")
    .replace(/\bper piece\b/i, "sekeping")
    .replace(/\s{2,}/g, " ")
    .trim();
}

const NAMES_ZH: Record<string, string> = {
  "normal-wash-small-car": "普通洗车（小型车）",
  "normal-wash-big-car": "普通洗车（大型车）",
  "machine-wash-only-small-car": "仅机洗（小型车）",
  "machine-wash-only-big-car": "仅机洗（大型车）",
  "high-roof-van-normal-shampoo": "高顶厢型车（普通洗车液）",
  "high-roof-van-colour-shampoo": "高顶厢型车（彩色洗车液）",
  "rainbow-wash-small-car": "彩虹洗车（小型车）",
  "rainbow-wash-big-car": "彩虹洗车（大型车）",
  "wash-motor-normal-shampoo": "摩托车清洗（普通洗车液）",
  "wash-motor-colour-shampoo": "摩托车清洗（彩色洗车液）",
  "vacuum-small-car": "吸尘（小型车）",
  "vacuum-big-car": "吸尘（大型车）",
  "clean-carpet": "清洗地毯",
  "water-coating-small-car": "水镀膜（小型车）",
  "water-coating-big-car": "水镀膜（大型车）",
  "wax-tyre-small-car": "轮胎上蜡（小型车）",
  "wax-tyre-big-car": "轮胎上蜡（大型车）",
  "polish-body": "车身抛光",
  "wax-body": "车身打蜡",
  "anti-bacteria-fogging": "抗菌雾化消毒",
  "wash-cushion": "清洗座椅",
  "polish-glass-coating-windscreen": "玻璃抛光镀膜（仅前挡风玻璃）",
  "polish-glass-coating-all": "玻璃抛光镀膜（全车玻璃）",
  "gtm-windscreen-cleaner": "GTM 挡风玻璃清洁剂",
  perfume: "车用香水",
  "dr-fresh": "Dr Fresh（杀灭蟑螂、昆虫与细菌）",
  "silicone-coated-wiper": "硅胶涂层雨刮",
  "microfiber-towel": "超细纤维毛巾",
  "car-battery": "Yokohama、Yoko、Yokobatt、Yokogrid 与 Amaron 电池",
};

/** Translate the words around the amount ("from RM50 onwards"); the RM figure is never touched. */
function priceZh(price: string): string {
  if (/call to enquire/i.test(price)) return "请来电咨询";
  const hasFrom = /\bfrom\b/i.test(price) || /\bonwards\b/i.test(price);
  const cleaned = price
    .replace(/\bfrom\b/i, "")
    .replace(/\bonwards\b/i, "")
    .replace(/\bper piece\b/i, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  const unit = /\bper piece\b/i.test(price) ? "／件" : "";
  return `${cleaned}${hasFrom ? " 起" : ""}${unit}`;
}

const SERVICES_MS: Record<string, [string, string]> = {
  "rainbow-wash": ["Cuci Pelangi", "Menggunakan syampu import berkualiti tinggi dengan kandungan lilin, menjadikan cat kereta lebih berkilat dan licin selepas dicuci. Tiga warna utama ialah merah, biru dan kuning. Warna ini tidak akan meninggalkan kesan pada kereta anda."],
  "water-coating": ["Water Coating", "Salutan kalis air yang membantu melindungi cat kereta daripada kerosakan UV dan mengekalkan kilauannya."],
  "gtm-windscreen-cleaner": ["Pencuci Cermin Depan GTM", "Menanggalkan najis burung, kesan serangga dan minyak pada permukaan kereta dengan berkesan. Memberi penglihatan memandu yang jelas pada siang dan malam."],
  "anti-bacteria": ["Anti Bakteria", "Membunuh 99.9% bakteria sambil membantu membersihkan udara dan menghilangkan bau dalam kereta."],
  vacuum: ["Vakum", "Vakum tempat duduk, pembersihan karpet, cermin dan papan pemuka, pengeringan kereta serta lilin tayar."],
  "wash-cushion": ["Cuci Kusyen", "Kaedah pencucian tempat duduk kami menanggalkan kotoran, kuman dan bau busuk dari bahagian dalam kereta."],
  "glass-coating": ["Salutan Kaca", "Salutan kalis air yang melindungi cermin daripada tompok air. Mengurangkan keperluan wiper dan memberi penglihatan lebih jelas walaupun hujan lebat."],
  "polish-body": ["Gilap Badan", "Menghilangkan calar halus, kesan pusaran, pengoksidaan, kotoran dan kecacatan kecil."],
  "wax-body": ["Lilin Badan", "Lapisan pelindung untuk mengekalkan kilauan kenderaan dan melindungi cat daripada UV."],
  "clean-carpet": ["Cuci Karpet", "Harga ditentukan mengikut panjang, lebar dan ketebalan."],
  "polish-glass": ["Gilap Kaca (Semua Cermin)", "Menanggalkan kesan minyak, kotoran dan tompok air."],
  perfume: ["Pewangi", "Udara segar untuk pemanduan yang selesa."],
  "dr-fresh": ["Dr Fresh", "Pembasmi serangga (terutamanya lipas) dan bakteria."],
};

const SERVICES_ZH: Record<string, [string, string]> = {
  "rainbow-wash": ["彩虹洗车", "采用含蜡的进口优质洗车液，洗后车漆更亮、更顺滑。主要有红、蓝、黄三种颜色，洗后不会在车身留下颜色。"],
  "water-coating": ["水镀膜", "拨水镀膜有助于保护车漆免受紫外线伤害，保持车身光泽。"],
  "gtm-windscreen-cleaner": ["GTM 挡风玻璃清洁剂", "有效去除车身表面的鸟粪、虫渍和油污，让您日夜行车视野清晰。"],
  "anti-bacteria": ["抗菌消毒", "杀灭 99.9% 细菌，同时帮助净化车内空气、去除异味。"],
  vacuum: ["吸尘", "座椅吸尘、地毯、车窗与仪表台清洁、车身擦干及轮胎上蜡。"],
  "wash-cushion": ["清洗座椅", "我们的座椅清洗方式可去除车内污渍、细菌和异味。"],
  "glass-coating": ["玻璃镀膜", "拨水镀膜保护玻璃免于水渍，减少使用雨刮，即使大雨视野也更清晰。"],
  "polish-body": ["车身抛光", "去除表面刮痕、旋涡纹、氧化层、污垢及其他细微瑕疵。"],
  "wax-body": ["车身打蜡", "一层保护膜，让爱车保持亮泽，并保护车漆免受紫外线伤害。"],
  "clean-carpet": ["清洗地毯", "价格按长度、宽度和厚度而定。"],
  "polish-glass": ["玻璃抛光（全车玻璃）", "去除油污、污垢和水渍。"],
  perfume: ["车用香水", "清新空气，驾驶更舒适。"],
  "dr-fresh": ["Dr Fresh", "杀灭昆虫（尤其是蟑螂）与细菌。"],
};

// Update these only after the owner has re-checked the price list.
const PRICES_CHECKED = {
  en: "Prices checked on 23 December 2026.",
  ms: "Harga disemak pada 23 Disember 2026.",
  zh: "价格核对日期：2026 年 12 月 23 日。",
};

const COPY = {
  en: {
    labels: ["Car Wash", "Vacuum", "Motor", "Add-On", "Other", "Retail", "Car Battery"],
    sizeEyebrow: "Car size guide",
    sizeTitle: "Which size is your car?",
    sizeIntro: "Prices depend on your car size. Match your car below, then read the price list.",
    listEyebrow: "Price list",
    listTitle: "Everything, with the price",
    note: "Prices marked \"from\" or \"onwards\" are starting prices. Speedy app member prices are on the ",
    noteLink: "promotion page",
    noteEnd: ".",
    guide: "What each service does",
    rainbowAlt: "Close-up of a car body covered in red, yellow and blue Rainbow Shampoo foam",
    ctaTitle: "Not sure which one fits your car?",
    ctaText: "Message us and we will point you to the right service and price.",
    whatsapp: "WhatsApp us",
    find: "Find an outlet",
    outlets: "/outlets/",
  },
  ms: {
    labels: ["Cuci Kereta", "Vakum", "Motosikal", "Tambahan", "Lain-lain", "Runcit", "Bateri Kereta"],
    sizeEyebrow: "Panduan saiz kereta",
    sizeTitle: "Kereta anda saiz mana?",
    sizeIntro: "Harga bergantung pada saiz kereta. Padankan kereta anda di bawah, kemudian baca senarai harga.",
    listEyebrow: "Senarai harga",
    listTitle: "Semua servis, lengkap dengan harga",
    note: "Harga bertanda \"dari\" dan \"ke atas\" ialah harga permulaan. Harga ahli aplikasi Speedy ada di ",
    noteLink: "halaman promosi",
    noteEnd: ".",
    guide: "Apa fungsi setiap servis",
    rainbowAlt: "Badan kereta diliputi buih Rainbow Shampoo merah, kuning dan biru",
    ctaTitle: "Tak pasti servis mana sesuai untuk kereta anda?",
    ctaText: "Hantar mesej dan kami akan tunjukkan servis serta harga yang betul.",
    whatsapp: "WhatsApp kami",
    find: "Cari cawangan",
    outlets: "/ms/cawangan/",
  },
  zh: {
    labels: ["洗车", "吸尘", "摩托车", "附加服务", "其他", "零售", "汽车电池"],
    sizeEyebrow: "车型指南",
    sizeTitle: "您的车属于哪种尺寸？",
    sizeIntro: "价格按车型而定。请先在下方对照您的车，再查看价格表。",
    listEyebrow: "价格表",
    listTitle: "全部服务，附上价格",
    note: "标有“起”的为起步价。Speedy 应用会员价请见",
    noteLink: "优惠页面",
    noteEnd: "。",
    guide: "各项服务说明",
    rainbowAlt: "车身覆盖红、黄、蓝三色彩虹泡沫的特写",
    ctaTitle: "不确定哪种服务适合您的车？",
    ctaText: "给我们发消息，我们会告诉您合适的服务和价格。",
    whatsapp: "WhatsApp 联系我们",
    find: "寻找分店",
    outlets: "/zh/outlets/",
  },
} as const;

export async function PriceBody({ lang }: { lang: Lang }) {
  const { prices, services, settings, outlets, promotions } = await getContent();
  const c = COPY[lang];
  const lines = callLines(outlets);

  // Names and the words around each amount are translated; the RM figures are never touched.
  const localName = (id: string, name: string) =>
    lang === "ms" ? (NAMES_MS[id] ?? name) : lang === "zh" ? (NAMES_ZH[id] ?? name) : name;
  const localPrice = (price: string) =>
    lang === "ms" ? priceMs(price) : lang === "zh" ? priceZh(price) : price;

  const groups = CATEGORIES.map((id, i) => ({
    id,
    label: c.labels[i],
    items: prices
      .filter((p) => p.category === id)
      .sort((a, b) => a.sort - b.sort)
      .map((p) => ({ ...p, name: localName(p.id, p.name), price: localPrice(p.price) })),
  })).filter((g) => g.items.length > 0);

  const table = lang === "ms" ? SERVICES_MS : lang === "zh" ? SERVICES_ZH : null;
  const infos = [...services]
    .sort((a, b) => a.sort - b.sort)
    .map((s) => {
      const t = table?.[s.slug];
      return t ? { ...s, name: t[0], description: t[1] } : s;
    });
  const featured = infos.find((s) => s.slug.includes("rainbow"));
  const rest = infos.filter((s) => s !== featured);
  const alt = (name: string) =>
    lang === "ms" ? `${name} di Speedy Car Wash` : lang === "zh" ? `Speedy Car Wash 的${name}` : `${name} at Speedy Car Wash`;

  return (
    <>
      <Section tone="white" eyebrow={c.sizeEyebrow} title={c.sizeTitle} intro={c.sizeIntro}>
        <SizeGuide lang={lang} />
      </Section>

      <FeaturedProducts lang={lang} promotions={promotions} outlets={outlets} settings={settings} />

      <Section tone="deep" eyebrow={c.listEyebrow} title={c.listTitle}>
        <CategoryNav ariaLabel={c.listEyebrow} items={groups.map(({ id, label }) => ({ id, label }))} />
        <div className="space-y-10 lg:block lg:columns-2 lg:gap-x-10 lg:space-y-0 [&>section]:lg:mb-14 [&>section]:lg:break-inside-avoid">
          {groups.map((g) => (
            <PriceGroup key={g.id} lang={lang} id={g.id} label={g.label} items={g.items} callLines={lines} support={{ display: settings.whatsappDisplay, url: settings.whatsappUrl }} />
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-white/85">
          {c.note}
          <Link href={localHref(lang, "/promotion/")} className="font-semibold text-sun underline underline-offset-4">
            {c.noteLink}
          </Link>
          {c.noteEnd}
        </p>
        <p className="mt-3 text-sm text-white/70">{PRICES_CHECKED[lang]}</p>
      </Section>

      {infos.length > 0 && (
        <Section tone="white" title={c.guide}>
          {featured && (
            <Reveal className="mb-10 md:mb-14">
              <article
                data-reveal
                className="ground-night relative overflow-hidden rounded-(--radius-card) md:grid md:grid-cols-[1fr_1.15fr]"
              >
                <div aria-hidden className="rainbow-bands absolute inset-x-0 top-0 z-10 h-2.5" />
                <div className="relative aspect-[16/10] md:aspect-auto md:min-h-80">
                  <Image
                    src={img(featured.image)}
                    alt={c.rainbowAlt}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 pt-8 md:p-10">
                  <h3 className="text-5xl md:text-7xl">{featured.name}</h3>
                  <p className="mt-4 max-w-[52ch] text-lg text-white/85">{featured.description}</p>
                </div>
              </article>
            </Reveal>
          )}
          <Reveal
            as="ul"
            className="grid list-none gap-x-12 md:grid-cols-2 [&>li]:border-t-[3px] [&>li]:border-dashed [&>li]:border-brand-ink/20"
          >
            {rest.map((s) => (
              <li key={s.slug} data-reveal className="flex gap-4 py-5">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-brand-soft sm:size-24">
                  <Image src={img(s.image)} alt={alt(s.name)} fill sizes="96px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-3xl">{s.name}</h3>
                  <p className="mt-1 text-base text-muted">{s.description}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </Section>
      )}

      <Section
        tone="white"
        title={lang === "ms" ? "Panduan setiap servis" : lang === "zh" ? "各项服务详解" : "Guide to each service"}
        intro={
          lang === "ms"
            ? "Harga, apa yang termasuk dan soalan lazim untuk setiap servis."
            : lang === "zh"
              ? "每项服务的价格、包含内容和常见问题。"
              : "Price, what is included and common questions for each service."
        }
      >
        <ul className="flex flex-wrap gap-3">
          {SERVICE_PAGES.map((sp) => (
            <li key={sp.slug}>
              <Link
                href={servicePath(lang, sp.slug)}
                className="inline-flex min-h-11 items-center rounded-full bg-brand-soft px-5 font-bold text-brand ring-1 ring-brand-line hover:bg-brand hover:text-white"
              >
                {sp.name[lang]}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <section className="ground-sun py-16 text-center sm:py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-5xl sm:text-6xl md:text-7xl">{c.ctaTitle}</h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-lg md:text-xl">{c.ctaText}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href={settings.whatsappUrl} variant="brand" icon={<MessageCircle aria-hidden className="size-5" />}>
              {c.whatsapp}
            </Button>
            <Button href={c.outlets} variant="outline" icon={<MapPin aria-hidden className="size-5" />}>
              {c.find}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
