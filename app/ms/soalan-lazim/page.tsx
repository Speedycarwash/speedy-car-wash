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
  title: "Soalan Lazim: Harga, Waktu dan Cara Cuci",
  description:
    "Soalan lazim Speedy Car Wash: harga dari RM9, berapa lama cuci, saiz kereta, Syampu Pelangi, waktu operasi, cawangan dan harga ahli di Sabah.",
  alternates: alternatesFor("ms", { en: "/faq/", ms: "/ms/soalan-lazim/", zh: "/zh/faq/" }),
  openGraph: { locale: "ms_MY", images: [{ url: "/ms/opengraph-image", width: 1200, height: 630, alt: "Speedy Car Wash: cuci kereta pandu lalu di Sabah dari RM9" }] },
};

export default async function SoalanLazimPage() {
  const { prices, outlets, settings } = await getContent();
  const lines = callLines(outlets);
  const P = (id: string, d: string) => prices.find((x) => x.id === id)?.price ?? d;
  const wa = (
    <a href={settings.whatsappUrl} target="_blank" rel="noopener noreferrer">
      WhatsApp {settings.whatsappDisplay}
    </a>
  );
  const callList = lines.map((l, i) => (
    <span key={l.tel}>
      {i > 0 && "; "}
      {l.label}:{" "}
      <a href={l.tel}>{l.display}</a>
    </span>
  ));

  const groups: { id: string; title: string; items: QAItem[] }[] = [
    {
      id: "harga",
      title: "Harga",
      items: [
        {
          q: "Berapa harga cuci kereta di Speedy Car Wash?",
          a: (
            <>
              Cuci biasa bermula dari {P("normal-wash-small-car", "RM9")} untuk kereta kecil dan{" "}
              {P("normal-wash-big-car", "RM11")} untuk kereta besar. Cuci Syampu Pelangi pula{" "}
              {P("rainbow-wash-small-car", "RM10")} dan {P("rainbow-wash-big-car", "RM12")}. Cuci
              mesin sahaja {P("machine-wash-only-small-car", "RM6")} untuk kereta kecil dan{" "}
              {P("machine-wash-only-big-car", "RM8")} untuk kereta besar. Motosikal pula{" "}
              {P("wash-motor-normal-shampoo", "RM6")} dengan syampu biasa dan{" "}
              {P("wash-motor-colour-shampoo", "RM8")} dengan syampu warna. Lihat{" "}
              <Link href="/ms/harga/">senarai harga penuh</Link>.
            </>
          ),
        },
        {
          q: "Kereta saya kecil atau besar? Macam mana dengan van?",
          a: (
            <>
              Kereta kecil ialah sedan atau kompak, contohnya Toyota Vios. Kereta besar ialah MPV,
              4WD atau SUV, contohnya Toyota Hilux. Van bumbung tinggi seperti Toyota LiteAce, Toyota
              Hiace dan Nissan Urvan ada harga sendiri: {P("high-roof-van-normal-shampoo", "RM12")}{" "}
              dengan syampu biasa dan {P("high-roof-van-colour-shampoo", "RM15")} dengan syampu
              warna.
            </>
          ),
        },
      ],
    },
    {
      id: "lawatan",
      title: "Datang ke cawangan",
      items: [
        {
          q: "Berapa lama masa cuci, dan perlu keluar kereta?",
          a: "Lebih kurang 4 minit. Ia pandu lalu, jadi anda kekal dalam kereta dan biarkan mesin serta pasukan kami buat kerja.",
        },
        {
          q: "Kereta rendah boleh cuci di Speedy?",
          a: "Boleh. Speedy guna konveyor rata yang sesuai untuk semua jenis kereta, termasuk kereta yang casisnya rendah. Speedy yang pertama membawa masuk konveyor ini di Malaysia.",
        },
        {
          q: "Pukul berapa buka?",
          a: (
            <>
              Semua cawangan buka setiap hari, 8 pagi hingga 8 malam. Untuk waktu operasi semasa cuti
              umum, sila WhatsApp kami untuk semak: {wa}.
            </>
          ),
        },
        {
          q: "Di mana cawangan Speedy, dan ada laluan yang lebih laju?",
          a: (
            <>
              Ada enam cawangan di Sabah: Putatan, Likas, Kepayan, Tuaran, Penampang dan Telipok.
              Likas juga ada Laluan Ekspres untuk pemandu yang tergesa-gesa, dan hanya di Likas.
              Lihat semua <Link href="/ms/cawangan/">cawangan</Link>.
            </>
          ),
        },
        {
          q: "Cara bayaran apa yang diterima?",
          a: <>Sila WhatsApp kami untuk semak sebelum datang: {wa}.</>,
        },
      ],
    },
    {
      id: "perkhidmatan",
      title: "Perkhidmatan",
      items: [
        {
          q: "Apa itu Syampu Pelangi, dan adakah ia meninggalkan kesan pada kereta?",
          a: "Syampu Pelangi ialah syampu import berkualiti tinggi yang ada kandungan lilin, dalam warna merah, biru dan kuning. Ia bantu cat kereta nampak lebih berkilat dan licin selepas dicuci. Warna ini tidak meninggalkan kesan pada kereta anda.",
        },
        {
          q: "Ada vakum bahagian dalam kereta?",
          a: (
            <>
              Ada. Vakum merangkumi tempat duduk dan karpet, pembersihan cermin dan papan pemuka,
              pengeringan kereta serta lilin tayar. Harganya {P("vacuum-small-car", "RM9")} untuk
              kereta kecil dan {P("vacuum-big-car", "RM11")} untuk kereta besar.
            </>
          ),
        },
        {
          q: "Apa servis tambahan yang ada, dan berapa harganya?",
          a: (
            <>
              Water coating {P("water-coating-small-car", "RM12")} untuk kereta kecil dan{" "}
              {P("water-coating-big-car", "RM15")} untuk kereta besar. Lilin tayar{" "}
              {P("wax-tyre-small-car", "RM1")} dan {P("wax-tyre-big-car", "RM2")}. Servis lain
              bermula dari: lilin badan {P("wax-body", "from RM90")}, penggilap badan{" "}
              {P("polish-body", "from RM220")} dan pengabusan anti bakteria {P("anti-bacteria-fogging", "RM25 onwards")}. Ini harga
              permulaan, jadi tanya kami untuk jumlah sebenar.
            </>
          ),
        },
        {
          q: "Ada jual bateri kereta?",
          a: (
            <>
              Kami ada bateri kereta jenama Yokohama, Yoko, Yokobatt, Yokogrid dan Amaron. Kami juga boleh hantar dan
              pasang di lokasi anda dalam kawasan Kota Kinabalu. Sila telefon cawangan terdekat untuk
              bertanya: {callList}.
            </>
          ),
        },
      ],
    },
    {
      id: "keahlian",
      title: "Keahlian",
      items: [
        {
          q: "Adakah ahli bayar lebih murah?",
          a: (
            <>
              Ya. Ahli aplikasi Speedy dapat harga ahli untuk perkhidmatan dan produk tertentu.
              Contohnya, water coating kereta kecil RM10 untuk ahli, bukannya RM12. Lihat senarai
              terkini di <Link href="/ms/promosi/">halaman promosi</Link>.
            </>
          ),
        },
        {
          q: "Macam mana nak jadi ahli?",
          a: <>Sila WhatsApp kami untuk semak cara mendapatkan harga ahli: {wa}.</>,
        },
      ],
    },
    {
      id: "hubungi",
      title: "Hubungi kami",
      items: [
        {
          q: "Macam mana nak hubungi Speedy Car Wash?",
          a: (
            <>
              Khidmat pelanggan: {wa}. Nombor ini boleh dihubungi melalui WhatsApp atau panggilan.
              Untuk bercakap dengan cawangan tertentu, guna nombor cawangan di bawah.
            </>
          ),
        },
        {
          q: "Nombor mana nak telefon untuk setiap cawangan?",
          a: <>{callList}.</>,
        },
      ],
    },
  ];

  return (
    <div lang="ms">
      <JsonLd data={faqSchema(groups.flatMap((g) => g.items))} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Utama", path: "/ms/" },
          { name: "Soalan lazim", path: "/ms/soalan-lazim/" },
        ])}
      />
      <PageHero
        eyebrow="Soalan lazim"
        title="Soalan cuci kereta anda, dijawab"
        intro="Harga, waktu operasi, saiz kereta dan cara cuci pandu lalu."
      />

      <Section tone="soft">
        <div className="mx-auto max-w-3xl">
          <p className="text-xl leading-relaxed text-brand-ink">
            Speedy Car Wash ialah cuci kereta pandu lalu di Sabah dengan enam cawangan, buka setiap
            hari 8 pagi hingga 8 malam. Cuci bermula dari {P("normal-wash-small-car", "RM9")} dan
            ambil masa lebih kurang 4 minit, dan anda kekal dalam kereta. Cari jawapan anda di
            bawah. Kalau tiada, {wa}.
          </p>
          <nav aria-label="Topik soalan lazim" className="mt-6 flex flex-wrap gap-2">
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
        title="Masih ada soalan?"
        intro="Hantar mesej di WhatsApp dan kami akan semak untuk anda."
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
