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
  title: "Cuci Kereta Murah Kota Kinabalu, Pandu Lalu dari RM9",
  description:
    "Cuci kereta pandu lalu di Sabah dari RM9. Enam cawangan sekitar Kota Kinabalu dan Tuaran, buka setiap hari 8 pagi hingga 8 malam. Lebih kurang 4 minit.",
  alternates: alternatesFor("ms", { en: "/", ms: "/ms/", zh: "/zh/" }),
  openGraph: { locale: "ms_MY", siteName: "Speedy Car Wash", type: "website", images: [{ url: "/ms/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: cuci kereta pandu lalu di Sabah dari RM9" }] },
};

const WHY = [
  {
    icon: Wallet,
    title: "Murah, dari RM9",
    text: "Cuci biasa kereta kecil bermula dari RM9. Harga jelas, jadi anda tahu berapa nak bayar sebelum masuk.",
  },
  {
    icon: Clock,
    title: "Lebih kurang 4 minit",
    text: "Pandu masuk, kekal dalam kereta dan keluar dengan kereta yang bersih. Sesuai untuk waktu rehat atau dalam perjalanan pulang.",
  },
  {
    icon: Layers,
    title: "Konveyor rata",
    text: "Speedy yang pertama membawa masuk konveyor rata di Malaysia. Ia sesuai untuk semua jenis kereta, termasuk yang casisnya rendah.",
  },
  {
    icon: Sparkles,
    title: "Syampu Pelangi",
    text: "Syampu import berkualiti tinggi dengan kandungan lilin, dalam warna merah, biru dan kuning. Warnanya tidak meninggalkan kesan pada kereta.",
  },
  {
    icon: Zap,
    title: "Laluan Ekspres di Likas",
    text: "Kalau anda tergesa-gesa, guna Laluan Ekspres. Ia ada di cawangan Likas sahaja.",
  },
] as const;

export default async function MalayHubPage() {
  const { prices, outlets, settings } = await getContent();
  const sorted = [...outlets].sort((a, b) => a.sort - b.sort);
  const posts = getAllPosts("ms").slice(0, 3);
  const P = (id: string, d: string) => prices.find((x) => x.id === id)?.price ?? d;

  const highlights = [
    {
      title: "Cuci biasa",
      rows: [
        ["Kereta kecil", P("normal-wash-small-car", "RM9")],
        ["Kereta besar", P("normal-wash-big-car", "RM11")],
      ],
    },
    {
      title: "Cuci Syampu Pelangi",
      rows: [
        ["Kereta kecil", P("rainbow-wash-small-car", "RM10")],
        ["Kereta besar", P("rainbow-wash-big-car", "RM12")],
      ],
    },
    {
      title: "Vakum",
      rows: [
        ["Kereta kecil", P("vacuum-small-car", "RM9")],
        ["Kereta besar", P("vacuum-big-car", "RM11")],
      ],
    },
    {
      title: "Cuci mesin sahaja",
      rows: [
        ["Kereta kecil", P("machine-wash-only-small-car", "RM6")],
        ["Kereta besar", P("machine-wash-only-big-car", "RM8")],
      ],
    },
    {
      title: "Van bumbung tinggi",
      rows: [
        ["Syampu biasa", P("high-roof-van-normal-shampoo", "RM12")],
        ["Syampu warna", P("high-roof-van-colour-shampoo", "RM15")],
      ],
    },
    {
      title: "Motosikal",
      rows: [
        ["Syampu biasa", P("wash-motor-normal-shampoo", "RM6")],
        ["Syampu warna", P("wash-motor-colour-shampoo", "RM8")],
      ],
    },
  ];

  const faqTeaser = [
    {
      q: "Berapa lama masa untuk cuci kereta?",
      a: "Lebih kurang 4 minit. Anda kekal dalam kereta sepanjang masa.",
    },
    {
      q: "Pukul berapa Speedy buka?",
      a: "Semua cawangan buka setiap hari, 8 pagi hingga 8 malam. Untuk waktu semasa cuti umum, sila WhatsApp kami untuk semak.",
    },
    {
      q: "Kereta rendah boleh dicuci?",
      a: "Boleh. Konveyor rata kami sesuai untuk semua jenis kereta, termasuk yang casisnya rendah.",
    },
    {
      q: "Adakah Syampu Pelangi meninggalkan kesan pada kereta?",
      a: "Tidak. Warna merah, biru dan kuning itu tidak meninggalkan kesan pada kereta anda selepas dicuci.",
    },
  ];

  return (
    <div lang="ms">
      <JsonLd data={breadcrumbSchema([{ name: "Utama", path: "/ms/" }])} />

      <PageHero
        eyebrow="Speedy Car Wash Sabah"
        title="Cuci kereta pandu lalu di Sabah, dari RM9"
        intro="Cepat, murah dan bersih. Enam cawangan sekitar Kota Kinabalu dan Tuaran, buka setiap hari 8 pagi hingga 8 malam."
      >
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            href={settings.whatsappUrl}
            variant="sun"
            icon={<MessageCircle aria-hidden className="size-5" />}
          >
            WhatsApp kami
          </Button>
          <Button href="/ms/cawangan/" variant="ghost">
            Cari cawangan
          </Button>
          <LangSwitch lang="ms" href="/" />
        </div>
      </PageHero>

      <Section tone="white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-4xl sm:text-5xl">Cuci kereta murah di Kota Kinabalu</h2>
          <p className="mt-5 text-xl leading-relaxed">
            Speedy Car Wash ialah cuci kereta pandu lalu automatik di Sabah. Cuci biasa bermula dari{" "}
            {P("normal-wash-small-car", "RM9")} untuk kereta kecil dan{" "}
            {P("normal-wash-big-car", "RM11")} untuk kereta besar. Satu cuci ambil masa lebih
            kurang 4 minit dan anda kekal dalam kereta.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Kami mula beroperasi pada 2015 dan kini ada enam cawangan: Putatan, Likas, Kepayan,
            Penampang, Telipok dan Tuaran. Kalau anda cari cuci kereta murah di Kota Kinabalu,
            pilih cawangan yang paling dekat dengan anda. Kami percaya semua orang patut dapat kereta yang bersih dengan hanya beberapa
            ringgit.
          </p>
          <h3 className="mt-8 text-3xl">Macam mana cuci pandu lalu berfungsi</h3>
          <ol className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed marker:font-semibold marker:text-brand">
            <li>Pandu masuk ke mana-mana cawangan Speedy yang sedang buka.</li>
            <li>Pilih cuci biasa atau Syampu Pelangi, ikut saiz kereta anda.</li>
            <li>Kekal dalam kereta dan biarkan mesin serta pasukan kami buat kerja.</li>
            <li>Dalam lebih kurang 4 minit, kereta anda siap dan anda boleh teruskan perjalanan.</li>
          </ol>
          <p className="mt-4 leading-relaxed text-muted">
            Selain cuci luar, kami ada vakum bahagian dalam, cuci motosikal, lilin tayar, water
            coating dan beberapa servis tambahan lain. Lihat semuanya di{" "}
            <Link
              href="/ms/harga/"
              className="font-semibold text-brand underline decoration-sun decoration-2 underline-offset-4"
            >
              halaman harga
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section
        tone="soft"
        eyebrow="Kenapa Speedy"
        title="Cepat, murah dan bersih"
        intro="Cuci kereta pandu lalu di Sabah yang mudah. Pandu masuk sahaja."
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
        eyebrow="Harga"
        title="Harga yang jelas"
        intro="Harga bergantung pada saiz kereta. Kereta kecil ialah sedan atau kompak seperti Toyota Vios. Kereta besar ialah MPV, 4WD atau SUV seperti Toyota Hilux."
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
          <Button href="/ms/harga/" variant="outline">
            Lihat senarai harga penuh
          </Button>
        </div>
      </Section>

      <Section
        tone="soft"
        eyebrow="Cawangan"
        title="Enam cawangan di Sabah"
        intro="Buka setiap hari, 8 pagi hingga 8 malam. Tekan nombor untuk telefon cawangan."
      >
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((o) => (
            <OutletCard key={o.slug} outlet={o} lang="ms" />
          ))}
        </ul>
      </Section>

      {posts.length > 0 && (
        <Section
          tone="white"
          eyebrow="Blog"
          title="Petua dan panduan terkini"
          intro="Jawapan ringkas untuk jaga kereta anda di Sabah."
        >
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} lang="ms" />
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/ms/blog/" variant="outline">
              Semua artikel
            </Button>
          </div>
        </Section>
      )}

      <Section tone={posts.length > 0 ? "soft" : "white"}>
        <div className="mx-auto max-w-3xl">
          <QA title="Soalan lazim" items={faqTeaser} />
          <div className="mt-8">
            <Button href="/ms/soalan-lazim/" variant="outline">
              Lihat semua soalan lazim
            </Button>
          </div>
        </div>
      </Section>

      <Section
        tone="deep"
        align="center"
        title="Jom cuci kereta anda"
        intro="Pandu masuk bila-bila masa dari 8 pagi hingga 8 malam. Ada soalan dulu? Hantar mesej kepada kami."
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            href={settings.whatsappUrl}
            variant="sun"
            icon={<MessageCircle aria-hidden className="size-5" />}
          >
            WhatsApp khidmat pelanggan
          </Button>
          <Button href="/ms/harga/" variant="ghost">
            Lihat semua harga
          </Button>
        </div>
      </Section>
    </div>
  );
}
