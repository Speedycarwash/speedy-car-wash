import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { QA, type QAItem } from "@/components/seo/QA";
import { getContent } from "@/lib/content";
import { callLines } from "@/lib/phones";
import { alternatesFor, breadcrumbSchema, faqSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "FAQ: Prices, Hours and How It Works",
  description:
    "Speedy Car Wash FAQ: prices from RM9, how long a wash takes, car sizes, Rainbow Shampoo, opening hours, outlets and member prices in Sabah.",
  alternates: alternatesFor("en", { en: "/faq/", ms: "/ms/soalan-lazim/", zh: "/zh/faq/" }),
};

export default async function FaqPage() {
  const { prices, outlets, settings } = await getContent();
  const lines = callLines(outlets);
  // Bare amount: the sentences already say "from", so drop "from" / "onwards".
  const P = (id: string, d: string) =>
    (prices.find((x) => x.id === id)?.price ?? d).replace(/\bfrom\b|\bonwards\b/gi, "").trim();
  const wa = (
    <a href={settings.whatsappUrl} target="_blank" rel="noopener noreferrer">
      WhatsApp {settings.whatsappDisplay}
    </a>
  );
  const callList = lines.map((l, i) => (
    <span key={l.tel}>
      {i > 0 && "; "}
      {l.label}:{" "}
      <a href={l.tel}>{l.display}</a>
    </span>
  ));

  const groups: { id: string; title: string; items: QAItem[] }[] = [
    {
      id: "prices",
      title: "Prices",
      items: [
        {
          q: "How much does a car wash cost at Speedy Car Wash?",
          a: (
            <>
              A normal wash starts from {P("normal-wash-small-car", "RM9")} for a small car and{" "}
              {P("normal-wash-big-car", "RM11")} for a big car. Rainbow Shampoo is{" "}
              {P("rainbow-wash-small-car", "RM10")} and {P("rainbow-wash-big-car", "RM12")}.
              Machine wash only is {P("machine-wash-only-small-car", "RM6")} for a small car and{" "}
              {P("machine-wash-only-big-car", "RM8")} for a big car. Motorcycles are{" "}
              {P("wash-motor-normal-shampoo", "RM6")} with normal shampoo and{" "}
              {P("wash-motor-colour-shampoo", "RM8")} with colour shampoo. See the{" "}
              <Link href="/services/">full price list</Link>.
            </>
          ),
        },
        {
          q: "Is my car small or big? What about a van?",
          a: (
            <>
              A small car is a sedan or compact, like a Toyota Vios. A big car is an MPV, 4WD or
              SUV, like a Toyota Hilux. High roof vans such as the Toyota LiteAce, Toyota Hiace and
              Nissan Urvan have their own price: {P("high-roof-van-normal-shampoo", "RM12")} with
              normal shampoo and {P("high-roof-van-colour-shampoo", "RM15")} with colour shampoo.
            </>
          ),
        },
      ],
    },
    {
      id: "visiting",
      title: "Visiting",
      items: [
        {
          q: "How long does a wash take, and do I stay in the car?",
          a: "About 4 minutes. It is a drive-thru, so you stay in your car and let the machine and the team do the work.",
        },
        {
          q: "Can I wash a low car at Speedy?",
          a: "Yes. Speedy uses a flat conveyor, which suits all types of cars including those with a low chassis. Speedy was the first in Malaysia to bring it in.",
        },
        {
          q: "Is a drive-thru wash safe for my paint?",
          a: (
            <>
              For everyday cars it is a common and practical way to keep paint clean. No automatic wash is
              risk-free, because brushes and cloth touch the car, so older or damaged paint can show marks.
              Read <Link href="/blog/drive-thru-car-wash-safe-for-paint/">is a drive-thru wash safe for paint</Link>.
            </>
          ),
        },
        {
          q: "Which outlet is nearest to me?",
          a: (
            <>
              Speedy has outlets in Putatan, Likas, Kepayan, Tuaran, Penampang and Telipok. Open the{" "}
              <Link href="/outlets/">outlets page</Link> and pick your area to see the address, phone number and map.
            </>
          ),
        },
        {
          q: "What time are you open?",
          a: (
            <>
              Every outlet is open daily, 8AM to 8PM, including public holidays, unless we announce a
              change of hours.
            </>
          ),
        },
        {
          q: "Where are your outlets, and is there a faster lane?",
          a: (
            <>
              There are six outlets in Sabah: Putatan, Likas, Kepayan, Tuaran, Penampang and
              Telipok. Likas also has an Express Lane for drivers in a hurry, and it is at Likas
              only. Browse all <Link href="/outlets/">outlets</Link>.
            </>
          ),
        },
        {
          q: "Which payment methods do you accept?",
          a: "We accept cash, QR payment, the Speedy app and e-wallets such as Shopee and Grab. We do not accept cards.",
        },
      ],
    },
    {
      id: "services",
      title: "Services",
      items: [
        {
          q: "What is Rainbow Shampoo, and will it stain my car?",
          a: "Rainbow Shampoo is an imported, high-quality shampoo with added wax, in red, blue and yellow. It helps your paint look shinier and smoother after the wash. The colours do not stain your car.",
        },
        {
          q: "Do you vacuum the inside?",
          a: (
            <>
              Yes. Vacuum covers the seats and carpet, cleans windows and dashboard, dries the car
              and waxes the tyres. It costs {P("vacuum-small-car", "RM9")} for a small car and{" "}
              {P("vacuum-big-car", "RM11")} for a big car.
            </>
          ),
        },
        {
          q: "What add-ons do you offer, and how much are they?",
          a: (
            <>
              Water coating is {P("water-coating-small-car", "RM12")} for a small car and{" "}
              {P("water-coating-big-car", "RM15")} for a big car. Tyre wax is{" "}
              {P("wax-tyre-small-car", "RM1")} and {P("wax-tyre-big-car", "RM2")}. Other add-ons
              are priced from: {P("wax-body", "from RM90")} for wax body,{" "}
              {P("polish-body", "from RM220")} for polish body and{" "}
              {P("anti-bacteria-fogging", "RM25 onwards")} for anti bacteria fogging. These are starting prices, so ask us for the exact amount.
            </>
          ),
        },
        {
          q: "What is water coating, and how long does it last?",
          a: (
            <>
              Water coating is a water-repellent layer that helps protect paint from UV damage and keeps
              the shine. It usually lasts about 3 to 4 weeks, depending on sun, rain and how often
              you wash. See <Link href="/services/water-coating/">water coating</Link>.
            </>
          ),
        },
        {
          q: "Can I wash a motorbike, van or 4WD?",
          a: (
            <>
              Yes. A 4WD is priced as a big car. Motorcycles start from {P("wash-motor-normal-shampoo", "RM6")} and high roof vans
              from {P("high-roof-van-normal-shampoo", "RM12")}. All six outlets do this. See{" "}
              <Link href="/services/motorbike-wash/">motorbike wash</Link> and <Link href="/services/van-and-big-car-wash/">van and big car wash</Link>.
            </>
          ),
        },
        {
          q: "Do you clean car seats and carpets?",
          a: (
            <>
              Yes. Seat cleaning (Wash Cushion) starts from {P("wash-cushion", "RM250")} and carpet cleaning from{" "}
              {P("clean-carpet", "RM50")}. Vacuum is {P("vacuum-small-car", "RM9")} for a small car and {P("vacuum-big-car", "RM11")} for a big car.
            </>
          ),
        },
        {
          q: "What should I do if my car was in a flood?",
          a: (
            <>
              Do not start the engine if water reached the interior or the engine bay. Have the car towed
              to a workshop first. Speedy can clean it once the workshop says it is safe. Read{" "}
              <Link href="/blog/flooded-car-what-to-do/">what to do with a flooded car</Link>.
            </>
          ),
        },
        {
          q: "Do you sell car batteries?",
          a: (
            <>
              We list Yokohama, Yoko, Yokobatt, Yokogrid and Amaron car batteries. We can also deliver and install one at
              your location in the Kota Kinabalu area. Please call your nearest outlet to enquire:{" "}
              {callList}.
            </>
          ),
        },
      ],
    },
    {
      id: "membership",
      title: "Membership",
      items: [
        {
          q: "Do members pay less?",
          a: (
            <>
              Yes. Speedy app members get member prices on selected services and products. For
              example, water coating for a small car is RM10 for members instead of RM12. See the
              current list on the <Link href="/promotion/">promotion page</Link>.
            </>
          ),
        },
        {
          q: "What is in the Speedy app, and how do I get the free wash?",
          a: (
            <>
              The app has reward points, cash back, vouchers, a spin wheel and member prices. Top up at
              least RM10 for the first time and you get one Normal Wash free. See the{" "}
              <Link href="/mobile-app/">app page</Link>.
            </>
          ),
        },
        {
          q: "How do I join?",
          a: <>Please WhatsApp us to check how to get member prices: {wa}.</>,
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      items: [
        {
          q: "How do I contact Speedy Car Wash?",
          a: (
            <>
              WhatsApp or call customer service on {wa}. To speak to a particular outlet, use the
              outlet numbers below.
            </>
          ),
        },
        {
          q: "What number do I call for each outlet?",
          a: <>{callList}.</>,
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={faqSchema(groups.flatMap((g) => g.items))} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq/" },
        ])}
      />
      <PageHero
        eyebrow="FAQ"
        title="Your car wash questions, answered"
        intro="Prices, hours, car sizes and how the drive-thru works."
      />

      <Section tone="soft">
        <div className="mx-auto max-w-3xl">
          <p className="text-xl leading-relaxed text-brand-ink">
            Speedy Car Wash is a drive-thru car wash in Sabah with six outlets, open daily 8AM to
            8PM. A wash starts from {P("normal-wash-small-car", "RM9")} and takes about 4 minutes,
            and you stay in your car. Find your answer below. If it is not here, {wa}.
          </p>
          <nav aria-label="FAQ topics" className="mt-6 flex flex-wrap gap-2">
            {groups.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="inline-flex min-h-11 items-center rounded-full border-2 border-brand px-4 text-sm font-semibold text-brand transition-colors duration-200 hover:bg-brand hover:text-white"
              >
                {g.title}
              </a>
            ))}
          </nav>
          <div className="mt-12 space-y-14">
            {groups.map((g) => (
              <QA key={g.id} id={g.id} title={g.title} items={g.items} className="scroll-mt-28" />
            ))}
          </div>
        </div>
      </Section>

      <Section
        tone="deep"
        align="center"
        title="Still have a question?"
        intro="Message us on WhatsApp and we will check for you."
      >
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            href={settings.whatsappUrl}
            variant="sun"
            icon={<MessageCircle aria-hidden className="size-5" />}
          >
            WhatsApp customer service
          </Button>
          <Button href="/services/" variant="ghost">
            See all prices
          </Button>
        </div>
      </Section>
    </>
  );
}
