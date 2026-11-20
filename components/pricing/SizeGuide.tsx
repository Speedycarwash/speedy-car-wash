// Car-size guide: which price applies to you. Two photo tiles with a sign-style tag,
// then one wide tile for the vans (not three identical cards).
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { img } from "@/lib/images";

const SIZES = [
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
] as const;

export function SizeGuide() {
  return (
    <Reveal as="ul" className="grid list-none gap-5 sm:grid-cols-2 md:gap-6">
      {SIZES.map((s) => (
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
