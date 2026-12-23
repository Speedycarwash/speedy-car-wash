import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { QA, type QAItem } from "@/components/seo/QA";
import { getContent } from "@/lib/content";
import { callLines } from "@/lib/phones";
import { alternatesFor, breadcrumbSchema, faqSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "常见问题：价格、营业时间与洗车方式",
  description:
    "Speedy Car Wash 常见问题：RM9 起的价格、洗车需要多久、车型分类、彩虹洗车液、营业时间、分店与会员价（沙巴）。",
  alternates: alternatesFor("zh", { en: "/faq/", ms: "/ms/soalan-lazim/", zh: "/zh/faq/" }),
  openGraph: { locale: "zh_CN", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: drive-thru car wash in Sabah from RM9" }] },
};

export default async function FaqPageZh() {
  const { prices, outlets, settings } = await getContent();
  const lines = callLines(outlets);
  // Price text for the Chinese pages: "from RM90" / "RM25 onwards" -> "RM90 起".
  const P = (id: string, d: string) => {
    const raw = prices.find((x) => x.id === id)?.price ?? d;
    const starts = /\bfrom\b|\bonwards\b/i.test(raw);
    const cleaned = raw.replace(/\bfrom\b/i, "").replace(/\bonwards\b/i, "").trim();
    return starts ? `${cleaned} 起` : cleaned;
  };
  const wa = (
    <a href={settings.whatsappUrl} target="_blank" rel="noopener noreferrer">
      WhatsApp {settings.whatsappDisplay}
    </a>
  );
  const callList = lines.map((l, i) => (
    <span key={l.tel}>
      {i > 0 && "；"}
      {l.label}：<a href={l.tel}>{l.display}</a>
    </span>
  ));

  const groups: { id: string; title: string; items: QAItem[] }[] = [
    {
      id: "prices",
      title: "价格",
      items: [
        {
          q: "Speedy Car Wash 洗一次车多少钱？",
          a: (
            <>
              普通洗车小型车 {P("normal-wash-small-car", "RM9")} 起，大型车{" "}
              {P("normal-wash-big-car", "RM11")}。彩虹洗车液洗车小型车{" "}
              {P("rainbow-wash-small-car", "RM10")}，大型车 {P("rainbow-wash-big-car", "RM12")}
              。仅机洗小型车 {P("machine-wash-only-small-car", "RM6")}，大型车{" "}
              {P("machine-wash-only-big-car", "RM8")}。摩托车使用普通洗车液{" "}
              {P("wash-motor-normal-shampoo", "RM6")}，使用彩色洗车液{" "}
              {P("wash-motor-colour-shampoo", "RM8")}。查看
              <Link href="/zh/prices/">完整价格表</Link>。
            </>
          ),
        },
        {
          q: "我的车算小型车还是大型车？厢型车呢？",
          a: (
            <>
              小型车指轿车或紧凑型车，例如 Toyota Vios。大型车指 MPV、四驱或 SUV，例如 Toyota
              Hilux。高顶厢型车如 Toyota LiteAce、Toyota Hiace 和 Nissan Urvan
              有单独定价：普通洗车液 {P("high-roof-van-normal-shampoo", "RM12")}，彩色洗车液{" "}
              {P("high-roof-van-colour-shampoo", "RM15")}。
            </>
          ),
        },
      ],
    },
    {
      id: "visit",
      title: "到店洗车",
      items: [
        {
          q: "洗一次车要多久？需要下车吗？",
          a: "大约 4 分钟。这是免下车洗车，您可以留在车内，交给机器和我们的团队处理。",
        },
        {
          q: "底盘很低的车可以在 Speedy 洗吗？",
          a: "可以。Speedy 使用平板输送带，适合各种车型，包括底盘较低的车。Speedy 是马来西亚第一家引进这种输送带的洗车场。",
        },
        {
          q: "免下车洗车会伤车漆吗？",
          a: (
            <>
              对日常用车来说，这是常见又实用的清洁方式。任何自动洗车都不是零风险，因为刷子和布料会接触车身，旧漆或已受损的车漆可能出现痕迹。详见<Link href="/zh/blog/drive-thru-car-wash-safe-for-paint/">免下车洗车对车漆安全吗</Link>。
            </>
          ),
        },
        {
          q: "哪一家分店离我最近？",
          a: (
            <>
              Speedy 在 Putatan、Likas、Kepayan、Tuaran、Penampang 和 Telipok 设有分店。请到<Link href="/zh/outlets/">分店页面</Link>选择您的地区，查看地址、电话和地图。
            </>
          ),
        },
        {
          q: "几点营业？",
          a: (
            <>
              所有分店每天营业，早上 8 点至晚上 8 点。公共假期的营业时间，请 WhatsApp 向我们确认：
              {wa}。
            </>
          ),
        },
        {
          q: "Speedy 的分店在哪里？有更快的通道吗？",
          a: (
            <>
              沙巴共有六家分店：Putatan、Likas、Kepayan、Tuaran、Penampang 和 Telipok。Likas
              另设快速通道，供赶时间的车主使用，仅 Likas 提供。查看全部
              <Link href="/zh/outlets/">分店</Link>。
            </>
          ),
        },
        {
          q: "接受哪些付款方式？",
          a: <>来店前请先 WhatsApp 向我们确认：{wa}。</>,
        },
      ],
    },
    {
      id: "services",
      title: "服务项目",
      items: [
        {
          q: "什么是彩虹洗车液？会在车上留下痕迹吗？",
          a: "彩虹洗车液是含蜡成分的优质进口洗车液，有红、蓝、黄三种颜色。洗后车漆更亮更顺滑。这些颜色不会在您的车上留下任何痕迹。",
        },
        {
          q: "有提供车内吸尘吗？",
          a: (
            <>
              有。吸尘包括座椅与地毯、清洁玻璃和仪表板、擦干车身以及轮胎上蜡。价格为小型车{" "}
              {P("vacuum-small-car", "RM9")}，大型车 {P("vacuum-big-car", "RM11")}。
            </>
          ),
        },
        {
          q: "有哪些附加服务？价格多少？",
          a: (
            <>
              水镀膜小型车 {P("water-coating-small-car", "RM12")}，大型车{" "}
              {P("water-coating-big-car", "RM15")}。轮胎上蜡 {P("wax-tyre-small-car", "RM1")} 与{" "}
              {P("wax-tyre-big-car", "RM2")}。其他服务起步价：车身打蜡 {P("wax-body", "RM90 起")}
              ，车身抛光 {P("polish-body", "RM220 起")}，抗菌雾化消毒{" "}
              {P("anti-bacteria-fogging", "RM25 起")}。以上为起步价，实际费用请向我们询问。
            </>
          ),
        },
        {
          q: "什么是水镀膜？能维持多久？",
          a: (
            <>
              水镀膜是一层防水涂层，帮助车漆抵挡紫外线并保持光泽。由于受日晒、雨水和洗车频率影响，我们无法给出确切月数。详见<Link href="/zh/prices/water-coating/">水镀膜</Link>。
            </>
          ),
        },
        {
          q: "摩托车、厢型车或四驱车可以洗吗？",
          a: (
            <>
              可以。四驱车按大型车收费。摩托车 {P("wash-motor-normal-shampoo", "RM6")} 起，高顶厢型车 {P("high-roof-van-normal-shampoo", "RM12")} 起。摩托车或厢型车请先向分店确认。详见<Link href="/zh/prices/motorbike-wash/">摩托车清洗</Link>和<Link href="/zh/prices/van-and-big-car-wash/">厢型车与大型车清洗</Link>。
            </>
          ),
        },
        {
          q: "有清洗座椅和地毯吗？",
          a: (
            <>
              有。座椅清洗（Wash Cushion）{P("wash-cushion", "RM250 起")}，地毯清洗 {P("clean-carpet", "RM50 起")}。吸尘小型车 {P("vacuum-small-car", "RM9")}，大型车 {P("vacuum-big-car", "RM11")}。
            </>
          ),
        },
        {
          q: "车子泡水了怎么办？",
          a: (
            <>
              若水已进入车厢或引擎室，请不要启动引擎，先拖到维修厂。维修厂确认安全后，Speedy 可以帮您清洁。详见<Link href="/zh/blog/flooded-car-what-to-do/">泡水车处理方法</Link>。
            </>
          ),
        },
        {
          q: "有卖汽车电池吗？",
          a: (
            <>
              我们有 Yokohama、Yoko、Yokobatt、Yokogrid 和 Amaron 品牌的汽车电池，亚庇地区还可送货上门并安装。请致电最近的分店咨询：
              {callList}。
            </>
          ),
        },
      ],
    },
    {
      id: "membership",
      title: "会员",
      items: [
        {
          q: "会员价格比较便宜吗？",
          a: (
            <>
              是的。Speedy 应用会员可享部分服务与产品的会员价。例如，小型车水镀膜会员价 RM10，原价
              RM12。最新列表请见
              <Link href="/zh/promotion/">优惠页面</Link>。
            </>
          ),
        },
        {
          q: "Speedy 应用有什么功能？如何获得免费洗车？",
          a: (
            <>
              应用提供奖励积分、现金回赠、优惠券、幸运转盘和会员价。首次充值至少 RM10，即可获得一次免费普通洗车。详见<Link href="/zh/mobile-app/">应用页面</Link>。
            </>
          ),
        },
        {
          q: "如何成为会员？",
          a: <>请 WhatsApp 向我们了解如何取得会员价：{wa}。</>,
        },
      ],
    },
    {
      id: "contact",
      title: "联系我们",
      items: [
        {
          q: "如何联系 Speedy Car Wash？",
          a: (
            <>
              客服 WhatsApp：{wa}。此号码可以 WhatsApp，也可以致电。若要联系特定分店，请拨打下方的分店电话。
            </>
          ),
        },
        {
          q: "各分店的电话号码是多少？",
          a: <>{callList}。</>,
        },
      ],
    },
  ];

  return (
    <div lang="zh-Hans">
      <JsonLd data={faqSchema(groups.flatMap((g) => g.items))} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "首页", path: "/zh/" },
          { name: "常见问题", path: "/zh/faq/" },
        ])}
      />
      <PageHero
        eyebrow="常见问题"
        title="您的洗车问题，这里解答"
        intro="价格、营业时间、车型分类与免下车洗车流程。"
      />

      <Section tone="soft">
        <div className="mx-auto max-w-3xl">
          <p className="text-xl leading-relaxed text-brand-ink">
            Speedy Car Wash 是沙巴的免下车洗车场，共有六家分店，每天早上 8 点至晚上 8
            点营业。洗车 {P("normal-wash-small-car", "RM9")} 起，约 4
            分钟完成，您全程留在车内。请在下方查找答案，找不到的话，{wa}。
          </p>
          <nav aria-label="常见问题主题" className="mt-6 flex flex-wrap gap-2">
            {groups.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="inline-flex min-h-11 items-center rounded-full border-2 border-brand px-4 text-sm font-semibold text-brand transition-colors duration-200 hover:bg-brand hover:text-white"
              >
                {g.title}
              </a>
            ))}
          </nav>
          <div className="mt-12 space-y-14">
            {groups.map((g) => (
              <QA key={g.id} id={g.id} title={g.title} items={g.items} className="scroll-mt-28" />
            ))}
          </div>
        </div>
      </Section>

      <Section
        tone="deep"
        align="center"
        title="还有其他问题？"
        intro="在 WhatsApp 给我们发消息，我们会为您查询。"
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
