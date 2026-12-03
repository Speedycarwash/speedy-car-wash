// Car-size guide: which price applies to you. Two photo tiles with a sign-style tag,
// then one wide tile for the vans (not three identical cards).
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { img } from "@/lib/images";
import type { Lang } from "@/lib/seo";

const SIZES = {
  en:
  [
    {
      key: "size-vios",
      label: "Small Car",
      types: "Sedan / Compact",
      example: "e.g. Toyota Vios",
      alt: "A Toyota Vios sedan, an example of a small car",
      wide: false,
    },
    {
      key: "size-hilux",
      label: "Big Car",
      types: "MPV / 4WD / SUV",
      example: "e.g. Toyota Hilux",
      alt: "A Toyota Hilux pickup, an example of a big car",
      wide: false,
    },
    {
      key: "size-van",
      label: "High Roof Van",
      types: "Toyota LiteAce / Hiace / Nissan Urvan",
      example: "Priced separately in the list below",
      alt: "A high roof van such as a Toyota Hiace",
      wide: true,
    },
  ],
  ms:
  [
    {
      key: "size-vios",
      label: "Kereta Kecil",
      types: "Sedan / Kompak",
      example: "Contoh: Toyota Vios",
      alt: "Toyota Vios, contoh kereta kecil",
      wide: false,
    },
    {
      key: "size-hilux",
      label: "Kereta Besar",
      types: "MPV / 4WD / SUV",
      example: "Contoh: Toyota Hilux",
      alt: "Toyota Hilux, contoh kereta besar",
      wide: false,
    },
    {
      key: "size-van",
      label: "Van Bumbung Tinggi",
      types: "Toyota LiteAce / Hiace / Nissan Urvan",
      example: "Ada harga sendiri dalam senarai",
      alt: "Van bumbung tinggi seperti Toyota Hiace",
      wide: true,
    },
  ],
  zh:
  [
    {
      key: "size-vios",
      label: "小型车",
      types: "轿车 / 紧凑型",
      example: "例如：Toyota Vios",
      alt: "Toyota Vios，小型车示例",
      wide: false,
    },
    {
      key: "size-hilux",
      label: "大型车",
      types: "MPV / 四驱 / SUV",
      example: "例如：Toyota Hilux",
      alt: "Toyota Hilux，大型车示例",
      wide: false,
    },
    {
      key: "size-van",
      label: "高顶厢型车",
      types: "Toyota LiteAce / Hiace / Nissan Urvan",
      example: "价格表中有单独定价",
      alt: "Toyota Hiace 等高顶厢型车",
      wide: true,
    },
  ],
};

export function SizeGuide({ lang = "en" }: { lang?: Lang }) {
  return (
    <Reveal as="ul" className="grid list-none gap-5 sm:grid-cols-2 md:gap-6">
      {SIZES[lang].map((s) => (
        <li
          key={s.key}
          data-reveal
          className={`overflow-hidden rounded-(--radius-card) ${
            s.wide
              ? "ground-sun sm:col-span-2 sm:grid sm:grid-cols-[1.1fr_1fr] sm:items-stretch"
              : "ground-blue"
          }`}
        >
          <div
            className={`relative bg-brand-deep ${
              s.wide ? "aspect-[16/9] sm:aspect-auto sm:min-h-72" : "aspect-[4/3]"
            }`}
          >
            <Image
              src={img(s.key)}
              alt={s.alt}
              fill
              sizes={s.wide ? "(min-width: 640px) 55vw, 100vw" : "(min-width: 640px) 50vw, 100vw"}
              className="object-cover"
            />
          </div>
          <div className={`flex flex-col justify-center p-6 ${s.wide ? "md:p-10" : ""}`}>
            <h3 className="text-5xl md:text-6xl">{s.label}</h3>
            <p className="mt-3 text-lg font-bold">{s.types}</p>
            <p className={`text-base ${s.wide ? "text-brand-ink/80" : "text-white/85"}`}>
              {s.example}
            </p>
          </div>
        </li>
      ))}
    </Reveal>
  );
}
