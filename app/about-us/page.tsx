import type { Metadata } from "next";
import { alternatesFor } from "@/lib/seo";
import Image from "next/image";
import { ExternalLink, ShieldCheck, Star, Wallet, Zap } from "lucide-react";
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
    icon: Wallet,
    title: "Affordable",
    text: "Everyone deserves a clean car for just a few ringgits, so we keep our prices low for every customer.",
  },
  {
    icon: ShieldCheck,
    title: "Trustworthy",
    text: "Customers' satisfaction is our top priority. We pay close attention to our technology, hand car washing techniques and equipment, from cloths and soaps to chemicals.",
  },
  {
    icon: Zap,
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
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal className="space-y-5 text-lg text-muted">
            <p data-reveal>
              <span className="font-semibold text-brand-ink">Speedy Car Wash Sabah</span> was
              founded in {settings.foundedYear}. Today we run {outlets.length} outlets across
              Sabah, and we aim to give our customers the best car wash we can.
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

          <Reveal className="grid grid-cols-2 gap-4">
            <div
              data-reveal
              className="relative aspect-[3/4] overflow-hidden rounded-(--radius-card) bg-brand-soft shadow-card"
            >
              <Image
                src={img("about-1")}
                alt="Speedy Car Wash drive-thru car wash in Sabah"
                fill
                sizes="(min-width: 1024px) 280px, 45vw"
                className="object-cover"
              />
            </div>
            <div
              data-reveal
              className="relative mt-8 aspect-[3/4] overflow-hidden rounded-(--radius-card) bg-brand-soft shadow-card"
            >
              <Image
                src={img("about-2")}
                alt="Speedy Car Wash outlet in Sabah"
                fill
                sizes="(min-width: 1024px) 280px, 45vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section
        tone="soft"
        eyebrow="Speedy at a glance"
        title="The numbers"
        intro="We were the first in Malaysia to bring in the Flat Conveyor, which can cater to all types of cars, including those with a low chassis."
      >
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
      </Section>

      <Section eyebrow="What we stand for" title="Our values">
        <Reveal as="ul" className="grid list-none gap-5 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              data-reveal
              className="rounded-(--radius-card) bg-brand-soft p-6 shadow-card"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand text-white">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="mt-4 text-3xl">{title}</h3>
              <p className="mt-2 text-base text-muted">{text}</p>
            </li>
          ))}
        </Reveal>
      </Section>

      <Section tone="soft">
        <Reveal className="mx-auto max-w-2xl rounded-(--radius-card) bg-white p-8 text-center shadow-card">
          <div data-reveal className="flex justify-center gap-1" aria-hidden>
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                className={`size-7 ${n <= rounded ? "fill-sun text-sun-deep" : "text-brand-line"}`}
              />
            ))}
          </div>
          <p data-reveal className="mt-3 font-display text-5xl font-extrabold italic text-brand">
            {settings.googleRating.toFixed(1)}
            <span className="sr-only"> out of 5 on Google</span>
          </p>
          <p data-reveal className="mt-1 text-base text-muted">
            Rated on Google, based on {settings.googleReviewCount} reviews (Penampang outlet)
          </p>
          <div data-reveal className="mt-5 flex justify-center">
            <Button
              href={settings.googleReviewsUrl}
              variant="outline"
              icon={<ExternalLink className="size-5" aria-hidden />}
            >
              Read our Google reviews
            </Button>
          </div>
        </Reveal>
      </Section>

      <Section tone="deep" align="center" title="Ready for a clean car?" intro="Drive in at any of our outlets. We will take care of the rest.">
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/outlets">Find an outlet</Button>
          <Button href={settings.whatsappUrl} variant="ghost">
            Chat on WhatsApp
          </Button>
        </div>
      </Section>
    </>
  );
}
