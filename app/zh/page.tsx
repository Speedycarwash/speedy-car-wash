import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Layers, MessageCircle, Sparkles, Wallet, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { BlogCard, OutletCard } from "@/components/seo/BlogCard";
import { LangSwitch } from "@/components/seo/LangSwitch";
import { QA } from "@/components/seo/QA";
import { getAllPosts } from "@/lib/blog";
import { getContent } from "@/lib/content";
import { alternatesFor, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "亚庇平价免下车洗车，RM9 起",
  description:
    "沙巴免下车洗车，RM9 起。亚庇与斗亚兰共六家分店，每天早上 8 点至晚上 8 点营业，约 4 分钟完成。",
  alternates: alternatesFor("zh", { en: "/", ms: "/ms/", zh: "/zh/" }),
  openGraph: { locale: "zh_CN", siteName: "Speedy Car Wash", type: "website" },
};

const WHY = [
  {
    icon: Wallet,
    title: "价格实惠，RM9 起",
    text: "小型车普通洗车 RM9 起。价格清楚，进场前就知道要付多少。",
  },
  {
    icon: Clock,
    title: "大约 4 分钟",
    text: "驶入后留在车内，出来就是一辆干净的车。午休或下班回家途中都很合适。",
  },
  {
    icon: Layers,
    title: "平板输送带",
    text: "Speedy 是马来西亚第一家引进平板输送带的洗车场，适合各种车型，包括底盘较低的车。",
  },
  {
    icon: Sparkles,
    title: "彩虹洗车液",
    text: "含蜡成分的优质进口洗车液，有红、蓝、黄三种颜色，不会在车上留下痕迹。",
  },
  {
    icon: Zap,
    title: "Likas 快速通道",
    text: "赶时间就走快速通道。仅 Likas 分店提供。",
  },
] as const;

export default async function ChineseHubPage() {
  const { prices, outlets, settings } = await getContent();
  const sorted = [...outlets].sort((a, b) => a.sort - b.sort);
  const posts = getAllPosts("zh").slice(0, 3);
  const P = (id: string, d: string) => prices.find((x) => x.id === id)?.price ?? d;

  const highlights = [
    {
      title: "普通洗车",
      rows: [
        ["小型车", P("normal-wash-small-car", "RM9")],
        ["大型车", P("normal-wash-big-car", "RM11")],
      ],
    },
    {
      title: "彩虹洗车",
      rows: [
        ["小型车", P("rainbow-wash-small-car", "RM10")],
        ["大型车", P("rainbow-wash-big-car", "RM12")],
      ],
    },
    {
      title: "吸尘",
      rows: [
        ["小型车", P("vacuum-small-car", "RM9")],
        ["大型车", P("vacuum-big-car", "RM11")],
      ],
    },
    {
      title: "仅机洗",
      rows: [
        ["小型车", P("machine-wash-only-small-car", "RM6")],
        ["大型车", P("machine-wash-only-big-car", "RM8")],
      ],
    },
    {
      title: "高顶厢型车",
      rows: [
        ["普通洗车液", P("high-roof-van-normal-shampoo", "RM12")],
        ["彩色洗车液", P("high-roof-van-colour-shampoo", "RM15")],
      ],
    },
    {
      title: "摩托车",
      rows: [
        ["普通洗车液", P("wash-motor-normal-shampoo", "RM6")],
        ["彩色洗车液", P("wash-motor-colour-shampoo", "RM8")],
      ],
    },
  ];

  const faqTeaser = [
    { q: "洗一次车要多久？", a: "大约 4 分钟，全程留在车内。" },
    {
      q: "Speedy 几点营业？",
      a: "所有分店每天早上 8 点至晚上 8 点营业。公共假期的营业时间，请 WhatsApp 向我们确认。",
    },
    {
      q: "底盘低的车可以洗吗？",
      a: "可以。我们的平板输送带适合各种车型，包括底盘较低的车。",
    },
    {
      q: "彩虹洗车液会在车上留下痕迹吗？",
      a: "不会。红、蓝、黄三种颜色洗后不会在您的车上留下任何痕迹。",
    },
  ];

  return (
    <div lang="zh-Hans">
      <JsonLd data={breadcrumbSchema([{ name: "首页", path: "/zh/" }])} />

      <PageHero
        eyebrow="Speedy Car Wash 沙巴"
        title="沙巴免下车洗车，RM9 起"
        intro="快速、实惠、干净。亚庇与斗亚兰共六家分店，每天早上 8 点至晚上 8 点营业。"
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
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
          <LangSwitch lang="zh" target="en" href="/" />
        </div>
      </PageHero>

      <Section tone="white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl sm:text-5xl">亚庇平价洗车</h2>
          <p className="mt-5 text-xl leading-relaxed">
            Speedy Car Wash 是沙巴的自动免下车洗车场。普通洗车小型车{" "}
            {P("normal-wash-small-car", "RM9")} 起，大型车 {P("normal-wash-big-car", "RM11")}
            。一次洗车约 4 分钟，您全程留在车内。
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            我们 2015 年开业，目前有六家分店：Putatan、Likas、Kepayan、Penampang、Telipok 和
            Tuaran。想在亚庇找平价洗车，选离您最近的分店即可。我们相信每个人只需花几令吉，就应该拥有一辆干净的车。
          </p>
          <h3 className="mt-8 text-3xl">免下车洗车怎么运作</h3>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed marker:font-semibold marker:text-brand">
            <li>驶入任何一家营业中的 Speedy 分店。</li>
            <li>按车型选择普通洗车或彩虹洗车。</li>
            <li>留在车内，交给机器和我们的团队处理。</li>
            <li>大约 4 分钟后，您的车就洗好了，可以继续上路。</li>
          </ol>
          <p className="mt-4 leading-relaxed text-muted">
            除了外部清洗，我们还提供车内吸尘、摩托车清洗、轮胎上蜡、水镀膜以及其他附加服务。详情请见
            <Link
              href="/zh/prices/"
              className="font-semibold text-brand underline decoration-sun decoration-2 underline-offset-4"
            >
              价格页面
            </Link>
            。
          </p>
        </div>
      </Section>

      <Section
        tone="soft"
        eyebrow="为什么选 Speedy"
        title="快速、实惠、干净"
        intro="沙巴最简单的免下车洗车。驶入即可。"
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="rounded-(--radius-card) bg-foam p-6 shadow-card ring-1 ring-brand-line"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand-soft text-brand">
                <Icon aria-hidden className="size-6" />
              </span>
              <h3 className="mt-4 text-2xl">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        tone="white"
        eyebrow="价格"
        title="价格一目了然"
        intro="价格按车型而定。小型车指轿车或紧凑型，如 Toyota Vios；大型车指 MPV、四驱或 SUV，如 Toyota Hilux。"
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((h) => (
            <li
              key={h.title}
              className="rounded-(--radius-card) border border-brand-line bg-foam p-6 shadow-card"
            >
              <h3 className="text-2xl">{h.title}</h3>
              <dl className="mt-4 space-y-3">
                {h.rows.map(([label, price]) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between border-b border-brand-line pb-3 last:border-0 last:pb-0"
                  >
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-display text-4xl font-extrabold italic text-brand">
                      {price}
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Button href="/zh/prices/" variant="outline">
            查看完整价格表
          </Button>
        </div>
      </Section>

      <Section
        tone="soft"
        eyebrow="分店"
        title="沙巴六家分店"
        intro="每天营业，早上 8 点至晚上 8 点。点击号码即可致电分店。"
      >
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((o) => (
            <OutletCard key={o.slug} outlet={o} lang="zh" />
          ))}
        </ul>
      </Section>

      {posts.length > 0 && (
        <Section
          tone="white"
          eyebrow="博客"
          title="最新小贴士与指南"
          intro="为沙巴车主整理的简明爱车解答。"
        >
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} lang="zh" />
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/zh/blog/" variant="outline">
              全部文章
            </Button>
          </div>
        </Section>
      )}

      <Section tone={posts.length > 0 ? "soft" : "white"}>
        <div className="mx-auto max-w-3xl">
          <QA title="常见问题" items={faqTeaser} />
          <div className="mt-8">
            <Button href="/zh/faq/" variant="outline">
              查看全部常见问题
            </Button>
          </div>
        </div>
      </Section>

      <Section
        tone="deep"
        align="center"
        title="一起把爱车洗干净"
        intro="每天早上 8 点至晚上 8 点随时驶入。想先问清楚？给我们发消息。"
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            href={settings.whatsappUrl}
            variant="sun"
            icon={<MessageCircle aria-hidden className="size-5" />}
          >
            WhatsApp 客服
          </Button>
          <Button href="/zh/prices/" variant="ghost">
            查看全部价格
          </Button>
        </div>
      </Section>
    </div>
  );
}
