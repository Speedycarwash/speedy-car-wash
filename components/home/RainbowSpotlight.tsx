import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { img } from "@/lib/images";
import type { ServiceInfo, ServicePrice } from "@/lib/types";
import { RainbowSweep } from "./RainbowSweep";

type Props = { service?: ServiceInfo; small?: ServicePrice; big?: ServicePrice };

export function RainbowSpotlight({ service, small, big }: Props) {
  if (!service) return null;
  const rows = [
    { label: "Small car", p: small },
    { label: "Big car", p: big },
  ].filter((r) => r.p);
  return (
    <Section tone="soft">
      <RainbowSweep className="relative overflow-hidden rounded-(--radius-card) border border-brand-line bg-foam shadow-lift">
        <div aria-hidden className="rainbow-gradient h-2 w-full" />
        <div
          aria-hidden
          data-sweep
          className="rainbow-gradient pointer-events-none absolute inset-y-0 left-0 w-3/5 opacity-0"
        />
        <div className="relative grid gap-6 p-6 md:grid-cols-2 md:items-center md:gap-10 md:p-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-soft">
            <Image
              src={img(service.image)}
              alt="Car covered in red, yellow and blue Rainbow Shampoo foam"
              fill
              sizes="(min-width: 768px) 480px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand">
              Rainbow Wash spotlight
            </p>
            <h2 className="text-4xl sm:text-5xl">How about some colour?</h2>
            <p className="mt-3 text-muted">{service.description}</p>
            {rows.length > 0 && (
              <dl className="mt-5 grid grid-cols-2 gap-3">
                {rows.map(({ label, p }) => (
                  <div key={label} className="rounded-xl bg-brand-soft p-4">
                    <dt className="text-sm font-semibold text-muted">{label}</dt>
                    <dd className="font-display text-4xl font-extrabold italic text-brand">
                      {p?.price}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            <div className="mt-6">
              <Button href="/services/" variant="brand">
                See all services
              </Button>
            </div>
          </div>
        </div>
      </RainbowSweep>
    </Section>
  );
}
