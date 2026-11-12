// One category of the price list: a clean card list, name left, price right.
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { ServicePrice } from "@/lib/types";

const RAINBOW = /rainbow|colou?r/i;

type Props = {
  id: string;
  label: string;
  items: ServicePrice[];
  phoneTel: string;
  phoneDisplay: string;
};

export function PriceGroup({ id, label, items, phoneTel, phoneDisplay }: Props) {
  const headingId = `heading-${id}`;
  return (
    <section
      id={`cat-${id}`}
      aria-labelledby={headingId}
      className="scroll-mt-40 md:scroll-mt-44"
    >
      <h3 id={headingId} className="mb-3 text-3xl md:text-4xl">
        {label}
      </h3>
      <ul className="divide-y divide-brand-line overflow-hidden rounded-(--radius-card) bg-foam shadow-card ring-1 ring-brand-line">
        {items.map((p) => {
          const rainbow = RAINBOW.test(p.name);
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
                <p className="font-medium">{p.name}</p>
                {isBattery && <p className="text-sm text-muted">{p.price}</p>}
              </div>
              {isBattery ? (
                <Button
                  href={phoneTel}
                  variant="outline"
                  icon={<Phone aria-hidden className="size-4" />}
                  aria-label={`Call ${phoneDisplay} to enquire about ${p.name}`}
                  className="shrink-0"
                >
                  Call
                </Button>
              ) : (
                <p className="shrink-0 text-right text-lg font-bold tabular-nums text-brand-deep">
                  {p.price}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
