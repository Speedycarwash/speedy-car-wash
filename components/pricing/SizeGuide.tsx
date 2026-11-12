// Car-size guide: three cards so visitors know which price applies to them.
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
  },
  {
    key: "size-hilux",
    label: "Big Car",
    types: "MPV / 4WD / SUV",
    example: "e.g. Toyota Hilux",
    alt: "A Toyota Hilux pickup, an example of a big car",
  },
  {
    key: "size-van",
    label: "High Roof Van",
    types: "Toyota LiteAce / Hiace / Nissan Urvan",
    example: "Priced separately in the list below",
    alt: "A high roof van such as a Toyota Hiace",
  },
] as const;

export function SizeGuide() {
  return (
    <Reveal as="ul" className="grid gap-5 sm:grid-cols-3">
      {SIZES.map((s) => (
        <li
          key={s.key}
          data-reveal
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
    </Reveal>
  );
}
