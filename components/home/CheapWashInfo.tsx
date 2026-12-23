// Readable text block near the bottom of the home page, in all three languages. It keeps the
// wording people search for ("cuci kereta murah", "cheap car wash") on the page itself.
import Link from "next/link";
import { QA } from "@/components/seo/QA";
import { ServiceLinks } from "@/components/seo/ServiceLinks";
import { ROUTES } from "@/lib/i18n";
import { Section } from "@/components/ui/Section";
import { localHref } from "@/lib/lang-path";
import type { Lang } from "@/lib/seo";

type Prices = { small: string; big: string };

const LINK_TITLES = {
  en: { services: "Our services", outlets: "Our outlets" },
  ms: { services: "Servis kami", outlets: "Cawangan kami" },
  zh: { services: "我们的服务", outlets: "我们的分店" },
};
const OUTLETS = [["putatan", "Putatan"], ["likas", "Likas"], ["kepayan", "Kepayan"], ["tuaran", "Tuaran"], ["penampang", "Penampang"], ["telipok", "Telipok"]];

const COPY = {
  en: {
    title: "Cheap car wash in Kota Kinabalu",
    lead: ({ small, big }: Prices) =>
      `Speedy Car Wash is an automatic drive-thru car wash in Sabah. A normal wash starts from ${small} for a small car and ${big} for a big car. One wash takes about 4 minutes and you stay in your car.`,
    body: "We started in 2015 and now have six outlets: Putatan, Likas, Kepayan, Penampang, Telipok and Tuaran. If you are looking for a cheap car wash in Kota Kinabalu (cuci kereta murah), pick the outlet nearest to you.",
    howTitle: "How the drive-thru wash works",
    steps: [
      "Drive in to any Speedy outlet during opening hours.",
      "Choose a normal wash or Rainbow Shampoo, based on your car size.",
      "Stay in your car and let the machine and our team do the work.",
      "In about 4 minutes your car is done and you can be on your way.",
    ],
    priceLink: "See the full price list",
    blogLink: "Read car care tips",
    faqTitle: "Common questions",
    faq: [
      { q: "How long does a car wash take?", a: "About 4 minutes. You stay in your car the whole time." },
      { q: "What time is Speedy open?", a: "Every outlet is open daily, 8AM to 8PM. We also open on public holidays, unless we announce a change of hours." },
      { q: "Can a low car be washed?", a: "Yes. Our flat conveyor suits all types of cars, including those with a low chassis." },
      { q: "Does Rainbow Shampoo stain my car?", a: "No. The red, blue and yellow colours do not stain your car." },
    ],
    faqLink: "See all questions",
  },
  ms: {
    title: "Cuci kereta murah di Kota Kinabalu",
    lead: ({ small, big }: Prices) =>
      `Speedy Car Wash ialah cuci kereta pandu lalu automatik di Sabah. Cuci biasa bermula dari ${small} untuk kereta kecil dan ${big} untuk kereta besar. Satu cuci ambil masa lebih kurang 4 minit dan anda kekal dalam kereta.`,
    body: "Kami mula beroperasi pada 2015 dan kini ada enam cawangan: Putatan, Likas, Kepayan, Penampang, Telipok dan Tuaran. Kalau anda cari cuci kereta murah di Kota Kinabalu, pilih cawangan yang paling dekat dengan anda.",
    howTitle: "Macam mana cuci pandu lalu berfungsi",
    steps: [
      "Pandu masuk ke mana-mana cawangan Speedy yang sedang buka.",
      "Pilih cuci biasa atau Syampu Pelangi, ikut saiz kereta anda.",
      "Kekal dalam kereta dan biarkan mesin serta pasukan kami buat kerja.",
      "Dalam lebih kurang 4 minit, kereta anda siap dan anda boleh teruskan perjalanan.",
    ],
    priceLink: "Lihat senarai harga penuh",
    blogLink: "Baca petua jaga kereta",
    faqTitle: "Soalan lazim",
    faq: [
      { q: "Berapa lama masa untuk cuci kereta?", a: "Lebih kurang 4 minit. Anda kekal dalam kereta sepanjang masa." },
      { q: "Pukul berapa Speedy buka?", a: "Semua cawangan buka setiap hari, 8 pagi hingga 8 malam. Cuti umum pun buka seperti biasa, kecuali ada makluman pertukaran waktu." },
      { q: "Kereta rendah boleh dicuci?", a: "Boleh. Konveyor rata kami sesuai untuk semua jenis kereta, termasuk yang casisnya rendah." },
      { q: "Adakah Syampu Pelangi meninggalkan kesan pada kereta?", a: "Tidak. Warna merah, biru dan kuning itu tidak meninggalkan kesan pada kereta anda selepas dicuci." },
    ],
    faqLink: "Lihat semua soalan lazim",
  },
  zh: {
    title: "亚庇平价洗车",
    lead: ({ small, big }: Prices) =>
      `Speedy Car Wash 是沙巴的自动免下车洗车场。普通洗车小型车 ${small} 起，大型车 ${big}。一次洗车约 4 分钟，您全程留在车内。`,
    body: "我们 2015 年开业，目前有六家分店：Putatan、Likas、Kepayan、Penampang、Telipok 和 Tuaran。想在亚庇找平价洗车（cuci kereta murah），选离您最近的分店即可。",
    howTitle: "免下车洗车怎么运作",
    steps: [
      "驶入任何一家营业中的 Speedy 分店。",
      "按车型选择普通洗车或彩虹洗车。",
      "留在车内，交给机器和我们的团队处理。",
      "大约 4 分钟后，您的车就洗好了，可以继续上路。",
    ],
    priceLink: "查看完整价格表",
    blogLink: "阅读爱车小贴士",
    faqTitle: "常见问题",
    faq: [
      { q: "洗一次车要多久？", a: "大约 4 分钟，全程留在车内。" },
      { q: "Speedy 几点营业？", a: "所有分店每天早上 8 点至晚上 8 点营业。公共假期照常营业，除非另行公布时间调整。" },
      { q: "底盘低的车可以洗吗？", a: "可以。我们的平板输送带适合各种车型，包括底盘较低的车。" },
      { q: "彩虹洗车液会在车上留下痕迹吗？", a: "不会。红、蓝、黄三种颜色洗后不会在您的车上留下任何痕迹。" },
    ],
    faqLink: "查看全部常见问题",
  },
};

const FAQ_PATH: Record<Lang, string> = { en: "/faq/", ms: "/ms/soalan-lazim/", zh: "/zh/faq/" };

const linkCls =
  "inline-flex min-h-11 items-center font-semibold text-brand underline decoration-sun decoration-2 underline-offset-4";

export function CheapWashInfo({ lang, small, big }: { lang: Lang } & Prices) {
  const c = COPY[lang];
  return (
    <Section tone="white">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-4xl sm:text-5xl">{c.title}</h2>
          <p className="mt-5 text-xl leading-relaxed">{c.lead({ small, big })}</p>
          <p className="mt-4 leading-relaxed text-muted">{c.body}</p>
          <h3 className="mt-8 text-3xl">{c.howTitle}</h3>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed marker:font-semibold marker:text-brand">
            {c.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-x-6">
            <Link href={localHref(lang, "/services/")} className={linkCls}>
              {c.priceLink}
            </Link>
            <Link href={localHref(lang, "/blog/")} className={linkCls}>
              {c.blogLink}
            </Link>
          </div>
        </div>
        <div>
          <QA title={c.faqTitle} items={c.faq} />
          <Link href={FAQ_PATH[lang]} className={`${linkCls} mt-6`}>
            {c.faqLink}
          </Link>
        </div>
      </div>
      <div className="mt-12 space-y-8">
        <div>
          <h3 className="mb-4 text-3xl">{LINK_TITLES[lang].services}</h3>
          <ServiceLinks lang={lang} />
        </div>
        <div>
          <h3 className="mb-4 text-3xl">{LINK_TITLES[lang].outlets}</h3>
          <ul className="flex flex-wrap gap-x-6">
            {OUTLETS.map(([slug, name]) => (
              <li key={slug}>
                <Link href={ROUTES[lang].outlet(slug)} className={linkCls}>
                  Speedy Car Wash {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
