// One category of the price list: a clean card list, name left, price right.
import { Phone } from "lucide-react";
import type { CallLine, ServicePrice } from "@/lib/types";
import { CallChooser } from "@/components/layout/CallChooser";

const RAINBOW = /rainbow|colou?r/i;

type Props = {
  id: string;
  label: string;
  items: ServicePrice[];
  callLines: CallLine[];
};

export function PriceGroup({ id, label, items, callLines }: Props) {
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
                <CallChooser
                  lines={callLines}
                  aria-label={`Call an outlet to enquire about ${p.name}`}
                  className="inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-brand px-6 font-semibold text-brand transition-colors duration-200 hover:bg-brand hover:text-white"
                >
                  <Phone aria-hidden className="size-4" />
                  Call
                </CallChooser>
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
