import type { Metadata } from "next";
import { alternatesFor } from "@/lib/seo";
import Image from "next/image";
import { ExternalLink, Star } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { AboutStats } from "@/components/outlets/AboutStats";
import { getContent } from "@/lib/content";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Drive-Thru Car Wash in Sabah Since 2015",
  description:
    "Speedy Car Wash started in 2015 and now runs 6 affordable drive-thru outlets across Kota Kinabalu, Penampang, Putatan, Tuaran and Telipok.",
  alternates: alternatesFor("en", { en: "/about-us/" }),
};

const values = [
  {
    title: "Affordable",
    text: "Everyone deserves a clean car for just a few ringgits, so we keep our prices low for every customer.",
  },
  {
    title: "Trustworthy",
    text: "Customers' satisfaction is our top priority. We pay close attention to our technology, hand car washing techniques and equipment, from cloths and soaps to chemicals.",
  },
  {
    title: "Speedy",
    text: "Stay in your vehicle and let us do the job. Your car comes out clean within minutes.",
  },
];

export default async function AboutPage() {
  const { settings, outlets } = await getContent();
  const rounded = Math.round(settings.googleRating);

  return (
    <>
      <PageHero
        eyebrow="Since 2015"
        title="About Speedy Car Wash"
        intro="Fast, cheap and clean. That is how we have washed cars across Sabah since 2015."
      />

      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Reveal className="space-y-5 text-lg text-muted">
            <p
              data-reveal
              className="font-display text-3xl font-bold italic leading-[1.08] text-brand-ink sm:text-4xl"
            >
              Speedy Car Wash Sabah was founded in {settings.foundedYear}. Today we run{" "}
              {outlets.length} outlets across Sabah, and we aim to give our customers the best car
              wash we can.
            </p>
            <p data-reveal>
              Our services range from drive-thru car washing, waxing and polishing to tyre waxing,
              all using the latest technologies to improve the car wash experience.
            </p>
            <p data-reveal>
              Our motto is to provide the most affordable, trustworthy and speedy car wash. Everyone
              deserves a clean car for just a few ringgits, within minutes. At Speedy, all you need
              to do is stay in your vehicle and let us do the job.
            </p>
            <p data-reveal>
              Customers&rsquo; satisfaction is our top priority. We pay close attention to everything
              behind the service, from the latest technology and hand car washing techniques to the
              equipment we use, including cloths, soaps and chemicals. We are passionate about
              making your vehicle look as shiny and new as possible.
            </p>
            <p data-reveal>
              We also aim to open more outlets across Sabah. Along the way we want to create more
              job opportunities for the community and increase their participation in
              socio-economic development.
            </p>
          </Reveal>

          <Reveal className="relative grid grid-cols-2 gap-4 sm:gap-5">
            <div
              data-reveal
              className="relative aspect-[3/4] -rotate-2 overflow-hidden rounded-(--radius-card) border-[6px] border-white bg-brand-soft shadow-lift"
            >
              <Image
                src={img("about-1")}
                alt="The Speedy Car Wash team together in a group photo"
                fill
                sizes="(min-width: 1024px) 280px, 45vw"
                className="object-cover"
              />
            </div>
            <div
              data-reveal
              className="relative mt-12 aspect-[3/4] rotate-2 overflow-hidden rounded-(--radius-card) border-[6px] border-white bg-brand-soft shadow-lift"
            >
              <Image
                src={img("about-2")}
                alt="Speedy Car Wash staff celebrating around a birthday cake"
                fill
                sizes="(min-width: 1024px) 280px, 45vw"
                className="object-cover"
              />
            </div>
            <div
              aria-hidden
              className="rainbow-bands absolute -bottom-5 left-4 h-2.5 w-28 -rotate-2 rounded-full"
            />
          </Reveal>
        </div>
      </Section>

      <section className="ground-sun py-16 sm:py-20 md:py-28">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <h2 className="text-5xl sm:text-6xl md:text-7xl">The numbers</h2>
          <p className="mt-5 max-w-[62ch] text-lg md:text-xl">
            We were the first in Malaysia to bring in the Flat Conveyor, which can cater to all
            types of cars, including those with a low chassis.
          </p>
          <div className="mt-10 md:mt-14">
            <AboutStats
              stats={[
                { label: "Founded", count: settings.foundedYear, from: settings.foundedYear - 40 },
                { label: "Outlets in Sabah", count: outlets.length },
                {
                  label: "Open every day",
                  text: settings.hours.replace(/^Daily\s+/i, ""),
                },
                {
                  label: "Flat Conveyor",
                  text: "First in Malaysia",
                  detail: "Suits low-chassis cars too",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <Section tone="deep" title="Our values">
        <Reveal
          as="ul"
          className="list-none [&>li]:border-t-[3px] [&>li]:border-dashed [&>li]:border-white/30"
        >
          {values.map(({ title, text }) => (
            <li
              key={title}
              data-reveal
              className="grid gap-3 py-8 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-10 md:py-10"
            >
              <h3 className="text-6xl text-sun sm:text-7xl md:text-8xl">{title}</h3>
              <p className="max-w-[48ch] text-lg text-white/85">{text}</p>
            </li>
          ))}
        </Reveal>
      </Section>

      <Section tone="white">
        <div className="mx-auto max-w-2xl drop-shadow-[0_18px_24px_rgb(11_26_58/0.25)]">
          <Reveal className="tear-both bg-paper paper-grain px-6 pb-14 pt-12 text-center sm:px-10">
            <div data-reveal className="flex justify-center gap-1" aria-hidden>
              {[1, 2, 3, 4, 5].map((n) => (
                <Star
                  key={n}
                  className={`size-8 ${n <= rounded ? "fill-sun text-brand-ink" : "text-brand-line"}`}
                />
              ))}
            </div>
            <p
              data-reveal
              className="num mt-3 font-display text-8xl font-black italic leading-none text-brand"
            >
              {settings.googleRating.toFixed(1)}
              <span className="sr-only"> out of 5 on Google</span>
            </p>
            <p data-reveal className="mt-3 text-base text-muted">
              Rated on Google, based on {settings.googleReviewCount} reviews (Penampang outlet)
            </p>
            <div data-reveal className="mt-6 flex justify-center">
              <Button
                href={settings.googleReviewsUrl}
                variant="outline"
                icon={<ExternalLink className="size-5" aria-hidden />}
              >
                Read our Google reviews
              </Button>
            </div>
            <div data-reveal className="mt-8 border-t-[3px] border-dashed border-brand-line pt-6">
              <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-brand">
                Reviews for our other outlets
              </p>
              <ul className="mt-4 flex list-none flex-wrap justify-center gap-3">
                {outlets
                  .filter((o) => o.slug !== "penampang")
                  .map((o) => (
                    <li key={o.slug}>
                      <Button
                        href={o.mapsUrl}
                        variant="outline"
                        icon={<ExternalLink className="size-4" aria-hidden />}
                        aria-label={`Read Google reviews for the ${o.name} outlet`}
                      >
                        {o.name}
                      </Button>
                    </li>
                  ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <section className="ground-night py-16 text-center sm:py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-5xl sm:text-6xl md:text-7xl">Ready for a clean car?</h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-lg text-white/85 md:text-xl">
            Drive in at any of our outlets. We will take care of the rest.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/outlets/">Find an outlet</Button>
            <Button href={settings.whatsappUrl} variant="ghost">
              Chat on WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
