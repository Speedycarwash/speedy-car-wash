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
  title: "Harga Cuci Kereta Pandu Lalu dari RM9",
  description:
    "Senarai harga Speedy Car Wash di Sabah: cuci kereta dari RM9, vakum, cuci motosikal, lilin, penggilap dan servis tambahan. Semak saiz kereta anda.",
  alternates: alternatesFor("ms", { en: "/services/", ms: "/ms/harga/", zh: "/zh/prices/" }),
  openGraph: { locale: "ms_MY", images: [{ url: "/ms/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: cuci kereta pandu lalu di Sabah dari RM9" }] },
};

const ORDER: { id: PriceCategory; label: string }[] = [
  { id: "car-wash", label: "Cuci Kereta" },
  { id: "vacuum", label: "Vakum" },
  { id: "motor", label: "Motosikal" },
  { id: "add-on", label: "Tambahan" },
  { id: "other", label: "Lain-lain" },
  { id: "retail", label: "Runcit" },
  { id: "battery", label: "Bateri Kereta" },
];

// Natural Malay names by price id. Unknown ids fall back to the English name.
const NAMES: Record<string, string> = {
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
  "car-soft-wiper": "Wiper Lembut Kereta",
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

const SIZES = [
  {
    key: "size-vios",
    label: "Kereta Kecil",
    types: "Sedan / Kompak",
    example: "Contoh: Toyota Vios",
    alt: "Toyota Vios, contoh kereta kecil",
  },
  {
    key: "size-hilux",
    label: "Kereta Besar",
    types: "MPV / 4WD / SUV",
    example: "Contoh: Toyota Hilux",
    alt: "Toyota Hilux, contoh kereta besar",
  },
  {
    key: "size-van",
    label: "Van Bumbung Tinggi",
    types: "Toyota LiteAce / Hiace / Nissan Urvan",
    example: "Ada harga sendiri dalam senarai",
    alt: "Van bumbung tinggi seperti Toyota Hiace",
  },
] as const;

export default async function HargaPage() {
  const { prices, outlets, settings, promotions } = await getContent();
  const lines = callLines(outlets);

  const groups = ORDER.map((c) => ({
    ...c,
    items: prices.filter((p) => p.category === c.id).sort((a, b) => a.sort - b.sort),
  })).filter((g) => g.items.length > 0);

  return (
    <div lang="ms">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Utama", path: "/ms/" },
          { name: "Harga", path: "/ms/harga/" },
        ])}
      />
      <PageHero
        eyebrow="Harga"
        title="Harga jujur. Tiada kejutan."
        intro="Cuci kereta dari RM9. Semak saiz kereta anda, pilih servis dan tahu harganya sebelum masuk."
      >
        <div className="mt-6">
          <Button href="#products" variant="ghost">
            Karpet, fogging, Dr Fresh & bateri
          </Button>
        </div>
      </PageHero>

      <Section
        tone="white"
        eyebrow="Panduan saiz kereta"
        title="Kereta anda saiz mana?"
        intro="Harga bergantung pada saiz kereta. Padankan kereta anda di bawah, kemudian baca senarai harga."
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

      <FeaturedProducts lang="ms" promotions={promotions} outlets={outlets} settings={settings} />

      <Section tone="soft" className="border-t-2 border-brand-line" eyebrow="Senarai harga" title="Semua servis, lengkap dengan harga">
        <nav aria-label="Kategori harga" className="mb-10 flex flex-wrap gap-2">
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
                  const rainbow = /pelangi|warna/i.test(name);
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
                        {priceMs(p.price)}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-muted">
          Harga bertanda &quot;dari&quot; dan &quot;ke atas&quot; ialah harga permulaan. Harga
          ahli aplikasi Speedy ada di{" "}
          <Link
            href="/promotion/"
            className="font-semibold text-brand underline decoration-sun decoration-2 underline-offset-4"
          >
            halaman promosi
          </Link>
          .
        </p>
      </Section>

      <Section
        tone="deep"
        align="center"
        title="Tak pasti servis mana sesuai untuk kereta anda?"
        intro="Hantar mesej dan kami akan tunjukkan servis serta harga yang betul."
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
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
        </div>
      </Section>
    </div>
  );
}
