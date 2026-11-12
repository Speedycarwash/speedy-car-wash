import { Star } from "lucide-react";
import type { Settings } from "@/lib/types";

type Props = { settings: Settings; outletCount: number };

export function TrustStrip({ settings, outletCount }: Props) {
  const items = [`Since ${settings.foundedYear}`, `${outletCount} outlets`, settings.hours];
  return (
    <div className="bg-brand text-white">
      <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 py-4 text-sm font-semibold sm:px-6 md:text-base">
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
        <li className="flex items-center gap-1.5">
          <Star size={16} className="fill-sun text-sun" aria-hidden />
          <span>
            {settings.googleRating}
            <span className="sr-only"> stars</span> from {settings.googleReviewCount} Google reviews
          </span>
        </li>
      </ul>
    </div>
  );
}
