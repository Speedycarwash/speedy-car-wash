import { Wallet, Palette, Layers, Zap, Timer } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

type Props = { startPrice: number };

export function WhySpeedy({ startPrice }: Props) {
  const cards = [
    {
      icon: Wallet,
      title: `Affordable, from RM${startPrice}`,
      text: "A proper car wash that will not stretch your wallet.",
    },
    {
      icon: Palette,
      title: "Rainbow Shampoo",
      text: "Imported shampoo in red, yellow and blue, with added wax for a smoother shine.",
    },
    {
      icon: Layers,
      title: "First Flat Conveyor in Malaysia",
      text: "Fits every car, including low-chassis ones.",
    },
    {
      icon: Zap,
      title: "Express Lane at Likas",
      text: "In a hurry? Drive up and get sparkling within minutes.",
    },
    {
      icon: Timer,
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
      <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ icon: Icon, title, text }) => (
          <article
            key={title}
            data-reveal
            className="rounded-(--radius-card) border border-brand-line bg-foam p-6 shadow-card"
          >
            <span className="mb-4 inline-flex size-12 items-center justify-center rounded-full bg-brand-soft text-brand">
              <Icon size={24} aria-hidden />
            </span>
            <h3 className="text-2xl">{title}</h3>
            <p className="mt-2 text-muted">{text}</p>
          </article>
        ))}
      </Reveal>
    </Section>
  );
}
