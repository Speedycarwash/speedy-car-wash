import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { FeaturedProducts } from "@/components/products/FeaturedProducts";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";
import { callLines } from "@/lib/phones";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";
import type { PriceCategory } from "@/lib/types";

export const metadata: Metadata = {
  title: "免下车洗车价格，RM9 起",
  description:
    "Speedy Car Wash 沙巴价格表：洗车 RM9 起，另有吸尘、摩托车清洗、打蜡、抛光及其他附加服务。先确认您的车型。",
  alternates: alternatesFor("zh", { en: "/services/", ms: "/ms/harga/", zh: "/zh/prices/" }),
  openGraph: { locale: "zh_CN" },
};

const ORDER: { id: PriceCategory; label: string }[] = [
  { id: "car-wash", label: "洗车" },
  { id: "vacuum", label: "吸尘" },
  { id: "motor", label: "摩托车" },
  { id: "add-on", label: "附加服务" },
  { id: "other", label: "其他" },
  { id: "retail", label: "零售" },
  { id: "battery", label: "汽车电池" },
];

// Chinese names by price id. Unknown ids fall back to the English name.
const NAMES: Record<string, string> = {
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
  "car-soft-wiper": "汽车软胶雨刮",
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

const SIZES = [
  {
    key: "size-vios",
    label: "小型车",
    types: "轿车 / 紧凑型",
    example: "例如：Toyota Vios",
    alt: "Toyota Vios，小型车示例",
  },
  {
    key: "size-hilux",
    label: "大型车",
    types: "MPV / 四驱 / SUV",
    example: "例如：Toyota Hilux",
    alt: "Toyota Hilux，大型车示例",
  },
  {
    key: "size-van",
    label: "高顶厢型车",
    types: "Toyota LiteAce / Hiace / Nissan Urvan",
    example: "价格表中有单独定价",
    alt: "Toyota Hiace 等高顶厢型车",
  },
] as const;

export default async function PricesPageZh() {
  const { prices, outlets, settings, promotions } = await getContent();
  const lines = callLines(outlets);

  const groups = ORDER.map((c) => ({
    ...c,
    items: prices.filter((p) => p.category === c.id).sort((a, b) => a.sort - b.sort),
  })).filter((g) => g.items.length > 0);

  return (
    <div lang="zh-Hans">
      <JsonLd
        data={breadcrumbSchema([
          { name: "首页", path: "/zh/" },
          { name: "价格", path: "/zh/prices/" },
        ])}
      />
      <PageHero
        eyebrow="价格"
        title="价格透明，没有意外。"
        intro="洗车 RM9 起。先确认您的车型，选好服务，进场前就知道价格。"
      >
        <div className="mt-6">
          <Button href="#products" variant="ghost">
            脚垫、雾化消毒、Dr Fresh 与电池
          </Button>
        </div>
      </PageHero>

      <Section
        tone="white"
        eyebrow="车型指南"
        title="您的车属于哪种尺寸？"
        intro="价格按车型而定。请先在下方对照您的车，再查看价格表。"
      >
        <ul className="grid gap-5 sm:grid-cols-3">
          {SIZES.map((s) => (
            <li
              key={s.key}
              className="overflow-hidden rounded-(--radius-card) bg-foam shadow-card ring-1 ring-brand-line"
            >
              <div className="relative aspect-[4/3] bg-brand-soft">
                <Image
                  src={img(s.key)}
                  alt={s.alt}
                  fill
                  sizes="(min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="text-3xl">{s.label}</h3>
                <p className="mt-1 font-semibold">{s.types}</p>
                <p className="text-sm text-muted">{s.example}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <FeaturedProducts lang="zh" promotions={promotions} outlets={outlets} settings={settings} />

      <Section tone="soft" className="border-t-2 border-brand-line" eyebrow="价格表" title="全部服务，附上价格">
        <nav aria-label="价格分类" className="mb-10 flex flex-wrap gap-2">
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#cat-${g.id}`}
              className="inline-flex min-h-11 items-center rounded-full border-2 border-brand bg-foam px-4 text-sm font-semibold text-brand transition-colors duration-200 hover:bg-brand hover:text-white"
            >
              {g.label}
            </a>
          ))}
        </nav>
        <div className="space-y-12 md:space-y-14">
          {groups.map((g) => (
            <section
              key={g.id}
              id={`cat-${g.id}`}
              aria-labelledby={`heading-${g.id}`}
              className="scroll-mt-28"
            >
              <h3 id={`heading-${g.id}`} className="mb-3 text-3xl md:text-4xl">
                {g.label}
              </h3>
              <ul className="divide-y divide-brand-line overflow-hidden rounded-(--radius-card) bg-foam shadow-card ring-1 ring-brand-line">
                {g.items.map((p) => {
                  const name = NAMES[p.id] ?? p.name;
                  const rainbow = /彩虹|彩色/.test(name);
                  const isBattery = p.category === "battery";
                  return (
                    <li
                      key={p.id}
                      className="relative flex min-h-16 items-center justify-between gap-4 py-3 pl-5 pr-4 sm:px-6"
                    >
                      {rainbow && (
                        <span
                          aria-hidden
                          className="rainbow-gradient absolute inset-y-0 left-0 w-1.5"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="font-medium">{name}</p>
                        {isBattery && (
                          <p className="mt-1 text-sm text-muted">
                            {lines.map((l, i) => (
                              <span key={l.tel}>
                                {i > 0 && " | "}
                                {l.label}:{" "}
                                <a
                                  href={l.tel}
                                  className="font-semibold text-brand underline decoration-sun decoration-2 underline-offset-4"
                                >
                                  {l.display}
                                </a>
                              </span>
                            ))}
                          </p>
                        )}
                      </div>
                      <p className="shrink-0 text-right text-lg font-bold tabular-nums text-brand-deep">
                        {priceZh(p.price)}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-muted">
          标有“起”的为起步价。Speedy 应用会员价请见{" "}
          <Link
            href="/promotion/"
            className="font-semibold text-brand underline decoration-sun decoration-2 underline-offset-4"
          >
            优惠页面
          </Link>
          。
        </p>
      </Section>

      <Section
        tone="deep"
        align="center"
        title="不确定哪种服务适合您的车？"
        intro="给我们发消息，我们会告诉您合适的服务和价格。"
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            href={settings.whatsappUrl}
            variant="sun"
            icon={<MessageCircle aria-hidden className="size-5" />}
          >
            WhatsApp 联系我们
          </Button>
          <Button href="/zh/outlets/" variant="ghost">
            寻找分店
          </Button>
        </div>
      </Section>
    </div>
  );
}
