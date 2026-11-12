import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { ServicePrice } from "@/lib/types";

type Group = { title: string; small?: ServicePrice; big?: ServicePrice };

export function PopularPrices({ groups }: { groups: Group[] }) {
  const shown = groups.filter((g) => g.small || g.big);
  if (!shown.length) return null;
  return (
    <Section
      eyebrow="Popular prices"
      title="Simple, honest pricing"
      intro="Pick your wash, drive in, done."
    >
      <Reveal className="grid gap-4 md:grid-cols-3">
        {shown.map((g) => (
          <article
            key={g.title}
            data-reveal
            className="rounded-(--radius-card) border border-brand-line bg-foam p-6 shadow-card"
          >
            <h3 className="text-2xl">{g.title}</h3>
            <dl className="mt-4 space-y-3">
              {[
                { label: "Small car", p: g.small },
                { label: "Big car", p: g.big },
              ]
                .filter((r) => r.p)
                .map(({ label, p }) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between border-b border-brand-line pb-3 last:border-0 last:pb-0"
                  >
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-display text-4xl font-extrabold italic text-brand">
                      {p?.price}
                    </dd>
                  </div>
                ))}
            </dl>
          </article>
        ))}
      </Reveal>
      <div className="mt-8">
        <Button href="/services/" variant="outline">
          See full price list
        </Button>
      </div>
    </Section>
  );
}
