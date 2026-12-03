// Station 7, Outlets. A hard cut to royal blue: every outlet is a lane exit sign
// (deep-blue panel, white inset border, yellow arrow). Reveal staggers them in.
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { Outlet, Settings } from "@/lib/types";
import { tr, trHours } from "@/lib/ui-text";
import { localHref } from "@/lib/lang-path";
import type { Lang } from "@/lib/seo";

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-9 shrink-0 text-sun md:size-11">
      <path d="M3 10h11V4l8 8-8 8v-6H3z" fill="currentColor" />
    </svg>
  );
}

const action =
  "inline-flex min-h-11 items-center justify-center rounded-full border-2 border-white/80 px-5 text-sm font-bold " +
  "text-white transition-colors hover:bg-white hover:text-brand-deep motion-reduce:transition-none";

export function OutletExits({ lang, outlets, settings }: { lang: Lang; outlets: Outlet[]; settings: Settings }) {
  const list = [...outlets].sort((a, b) => a.sort - b.sort);
  const hours = lang === "en" ? settings.hours.replace(/^Daily\s+/i, "daily, ").replace(" - ", " to ") : trHours(lang, settings.hours).replace(/^Setiap/, "setiap");

  return (
    <section
      id="outlets"
      data-station="outlets"
      aria-labelledby="outlets-title"
      className="ground-blue relative overflow-hidden py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2
          id="outlets-title"
          className="text-[clamp(3.2rem,10vw,7rem)] font-black leading-[0.86] tracking-[-0.02em]"
        >
          {tr(lang, "{count} lanes across Sabah.", { count: outlets.length })}
        </h2>
        <p className="mt-5 max-w-md text-lg font-medium">{tr(lang, "Open {hours}. Pick the one on your way.", { hours })}</p>

        <Reveal className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.09}>
          {list.map((o) => (
            <article key={o.slug} data-reveal className="rounded-2xl bg-brand-deep p-2 shadow-lift">
              <div className="flex h-full flex-col rounded-xl border-[3px] border-white p-5">
                <div className="flex items-start justify-between gap-3">
                  <Arrow />
                  {o.expressLane && (
                    <span className="rounded-full bg-sun px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-brand-ink">
                      {tr(lang, "Express Lane")}
                    </span>
                  )}
                </div>
                <h3 className="mt-4 text-5xl font-black leading-[0.9] md:text-6xl">{o.name}</h3>
                <p className="mt-3 text-sm text-white/85">
                  {o.address.split(",").slice(0, 2).join(",").trim()}
                </p>
                <p className="num mt-1 text-sm font-bold text-sun">{o.phoneDisplay}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  <a href={o.mapsUrl} target="_blank" rel="noopener noreferrer" className={action}>
                    {tr(lang, "Maps")}
                  </a>
                  {o.wazeUrl && (
                    <a href={o.wazeUrl} target="_blank" rel="noopener noreferrer" className={action}>
                      Waze
                    </a>
                  )}
                  <a href={o.phoneTel} className={action}>
                    {tr(lang, "Call")}<span className="sr-only"> {o.name}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </Reveal>

        <div className="mt-10">
          <Button href={localHref(lang, "/outlets/")} variant="sun">
            {tr(lang, "All outlet details")}
          </Button>
        </div>
      </div>
    </section>
  );
}
