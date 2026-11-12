import Image from "next/image";
import { Wallet, Palette, Layers, Zap, Timer } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { img } from "@/lib/images";

type Props = { startPrice: number };

export function WhySpeedy({ startPrice }: Props) {
  const cards = [
    {
      icon: Wallet,
      image: "banner-app-desktop",
      alt: "Speedy Car Wash drive-thru arch with the price board above it",
      title: `Affordable, from RM${startPrice}`,
      text: "A proper car wash that will not stretch your wallet.",
    },
    {
      icon: Palette,
      image: "svc-rainbow",
      alt: "Car covered in red, yellow and blue Rainbow Shampoo foam",
      title: "Rainbow Shampoo",
      text: "Imported shampoo in red, yellow and blue, with added wax for a smoother shine.",
    },
    {
      icon: Layers,
      image: "feature-technology",
      alt: "The flat conveyor at the entrance of a Speedy wash tunnel",
      title: "First Flat Conveyor in Malaysia",
      text: "Fits every car, including low-chassis ones.",
    },
    {
      icon: Zap,
      image: "feature-likas",
      alt: "Inside the automatic wash tunnel at the Likas outlet",
      title: "Express Lane at Likas",
      text: "In a hurry? Drive up and get sparkling within minutes.",
    },
    {
      icon: Timer,
      image: "feature-inside-out",
      alt: "Clean car interior with the dashboard and seats",
      title: "Stay in your car, about 4 minutes",
      text: "Drive in, sit back and drive out clean.",
    },
  ];
  return (
    <Section
      eyebrow="Why Speedy"
      title="Wash day, made easy"
      intro="Drive-thru convenience at honest prices."
    >
      <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {cards.map(({ icon: Icon, image, alt, title, text }, i) => (
          <article
            key={title}
            data-reveal
            className={`group overflow-hidden rounded-(--radius-card) border border-brand-line bg-foam shadow-card lg:col-span-2 ${
              i >= 3 ? "lg:col-span-3" : ""
            }`}
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-brand-soft">
              <Image
                src={img(image)}
                alt={alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 ease-(--ease-out-soft) group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <span className="absolute bottom-3 left-3 inline-flex size-11 items-center justify-center rounded-full bg-sun text-brand-ink shadow-card">
                <Icon size={22} aria-hidden />
              </span>
            </div>
            <div className="p-6">
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-2 text-muted">{text}</p>
            </div>
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
