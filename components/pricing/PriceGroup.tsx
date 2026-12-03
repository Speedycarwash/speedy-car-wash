// One category of the price list, styled as a paper receipt: zigzag tear top and
// bottom, item ........ price with dotted leaders, prices in big italic display type.
import { Phone } from "lucide-react";
import type { Lang } from "@/lib/seo";
import type { CallLine, ServicePrice } from "@/lib/types";
import { CallChooser } from "@/components/layout/CallChooser";

const RAINBOW = /rainbow|colou?r|pelangi|warna|彩/i;

const COPY = {
  en: { count: (n: number) => `${n} ${n === 1 ? "item" : "items"}`, call: "Call", ask: (name: string) => `Call an outlet to enquire about ${name}` },
  ms: { count: (n: number) => `${n} item`, call: "Telefon", ask: (name: string) => `Telefon cawangan untuk bertanya tentang ${name}` },
  zh: { count: (n: number) => `${n} 项`, call: "致电", ask: (name: string) => `致电分店咨询${name}` },
};
const leader =
  "min-w-4 flex-1 self-end border-b-[3px] border-dotted border-brand-ink/30";

type Props = {
  lang?: Lang;
  id: string;
  label: string;
  items: ServicePrice[];
  callLines: CallLine[];
  support: { display: string; url: string };
};

export function PriceGroup({ lang = "en", id, label, items, callLines, support }: Props) {
  const c = COPY[lang];
  const headingId = `heading-${id}`;
  return (
    <section
      id={`cat-${id}`}
      aria-labelledby={headingId}
      className="scroll-mt-40 md:scroll-mt-44"
    >
      {/* drop-shadow lives on the wrapper: the tear mask would clip a box-shadow */}
      <div className="drop-shadow-[0_18px_24px_rgb(6_12_29/0.35)]">
        <div className="tear-both bg-paper paper-grain px-5 pb-12 pt-10 text-brand-ink sm:px-8">
          <div className="flex items-end justify-between gap-4 border-b-2 border-dashed border-brand-ink/30 pb-4">
            <h3 id={headingId} className="text-4xl md:text-5xl">
              {label}
            </h3>
            <p className="pb-1 text-xs font-bold uppercase tracking-[0.18em] text-muted">
              {c.count(items.length)}
            </p>
          </div>
          <ul>
            {items.map((p) => {
              const rainbow = RAINBOW.test(p.name);
              const isBattery = p.category === "battery";
              return (
                <li key={p.id} className="flex min-h-14 items-center gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 text-base font-semibold leading-snug sm:text-lg">
                      {rainbow && (
                        <span aria-hidden className="rainbow-bands h-3 w-6 shrink-0 rounded-sm" />
                      )}
                      <span>{p.name}</span>
                    </p>
                    {isBattery && <p className="text-sm text-muted">{p.price}</p>}
                  </div>
                  <span aria-hidden className={`${leader} mb-1.5`} />
                  {isBattery ? (
                    <CallChooser
                      lines={callLines}
                      support={support}
                      aria-label={c.ask(p.name)}
                      className="bevel inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-sun px-6 font-bold text-brand-ink transition-[transform,background-color] duration-150 hover:bg-sun-deep active:translate-y-px active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100"
                    >
                      <Phone aria-hidden className="size-4" />
                      {c.call}
                    </CallChooser>
                  ) : (
                    <p className="num shrink-0 text-right font-display font-black italic leading-none text-brand-deep sm:text-4xl max-sm:text-[1.65rem]">
                      {p.price}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
