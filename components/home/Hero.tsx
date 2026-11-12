import { MessageCircle, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { HeroStage } from "./HeroStage";
import { HeroArt } from "./HeroArt";

type Props = { price: number; whatsappUrl: string };

export function Hero({ price, whatsappUrl }: Props) {
  return (
    <HeroStage price={price}>
      <div
        aria-hidden
        className="speed-lines pointer-events-none absolute -left-10 top-[58%] h-28 w-56 opacity-20 md:w-96"
      />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 px-4 sm:px-6 md:grid-cols-2 md:gap-6">
        <div>
          <p
            data-hero-fade
            className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-sun"
          >
            Auto drive-thru car wash · Sabah
          </p>
          <h1 className="text-6xl sm:text-7xl md:text-8xl">
            <span data-hero-line className="block">
              Fast,
            </span>
            <span data-hero-line className="block">
              Cheap &amp;
            </span>
            <span data-hero-line className="block text-sun">
              Clean.
            </span>
          </h1>
          <p
            data-hero-fade
            lang="ms"
            className="mt-4 font-display text-2xl font-bold italic text-white/90 sm:text-3xl"
          >
            Cepat, Murah &amp; Bersih
          </p>

          <div
            data-hero-badge
            role="img"
            aria-label={`Car wash from RM${price}`}
            className="mt-6 inline-flex items-baseline gap-2 rounded-full bg-sun px-6 py-2 text-brand-ink shadow-lift"
          >
            <span aria-hidden className="text-sm font-bold uppercase tracking-wider">
              from
            </span>
            <span aria-hidden className="font-display text-5xl font-extrabold italic leading-none">
              RM<span data-price-count>{price}</span>
            </span>
          </div>

          <div data-hero-fade className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={whatsappUrl} variant="sun" icon={<MessageCircle size={20} aria-hidden />}>
              WhatsApp us
            </Button>
            <Button href="/outlets/" variant="ghost" icon={<MapPin size={20} aria-hidden />}>
              Find an outlet
            </Button>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <HeroArt />
        </div>
      </div>
    </HeroStage>
  );
}
