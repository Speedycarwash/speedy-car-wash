// The Contact page, shared by the three languages.
import { Mail, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/outlets/ContactForm";
import { getContent } from "@/lib/content";
import { ROUTES } from "@/lib/i18n";
import { callLines } from "@/lib/phones";
import Link from "next/link";
import type { Lang } from "@/lib/seo";
import { tr, trHours } from "@/lib/ui-text";

function FacebookMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden>
      <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V13h2.8v8h3.2z" />
    </svg>
  );
}

function InstagramMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden>
      <path d="M16.6 3c.3 2.3 1.7 3.9 4 4.1v3.1c-1.5.1-2.8-.4-4-1.1v6.1c0 3.5-2.6 5.8-5.7 5.8-3.1 0-5.6-2.4-5.6-5.5 0-3.4 2.9-5.9 6.3-5.5v3.2c-1.5-.4-3.1.6-3.1 2.3 0 1.4 1.1 2.4 2.4 2.4 1.5 0 2.5-1.1 2.5-2.7V3h3.2z" />
    </svg>
  );
}

const tile =
  "group flex items-center gap-4 rounded-(--radius-card) p-5 transition-[transform,background-color] " +
  "duration-150 ease-(--ease-out-soft) active:translate-y-px active:scale-[0.98] " +
  "motion-reduce:transition-none motion-reduce:active:scale-100";

export async function ContactBody({ lang }: { lang: Lang }) {
  const { settings, outlets } = await getContent();

  const options = [
    {
      key: "email",
      href: `mailto:${settings.email}`,
      label: tr(lang, "Email"),
      detail: settings.email,
      icon: <Mail className="size-7" aria-hidden />,
    },
    {
      key: "facebook",
      href: settings.facebookUrl,
      label: "Facebook",
      detail: tr(lang, "Message or follow our page"),
      icon: <FacebookMark />,
      external: true,
    },
    {
      key: "instagram",
      href: settings.instagramUrl,
      label: "Instagram",
      detail: "@speedycarwashkk",
      icon: <InstagramMark />,
      external: true,
    },
    {
      key: "tiktok",
      href: settings.tiktokUrl,
      label: "TikTok",
      detail: "@speedycarwashkk",
      icon: <TikTokMark />,
      external: true,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={tr(lang, "Get in touch")}
        title={tr(lang, "Contact us")}
        intro={tr(lang, "Questions about a service or an outlet? Message us, or send an enquiry below. We are open daily {hours}.", { hours: trHours(lang, settings.hours).replace(/^(Daily|Setiap hari|每日)\s*/i, "") })}
      />

      <Section tone="white">
        <Reveal className="grid gap-5 lg:grid-cols-[1.35fr_1fr] lg:gap-6">
          <a
            data-reveal
            href={settings.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ground-sun bevel group flex flex-col justify-between gap-10 rounded-(--radius-card) p-7 transition-[transform,background-color] duration-150 ease-(--ease-out-soft) hover:bg-sun-deep active:translate-y-px active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100 md:min-h-72 md:p-10"
          >
            <span className="inline-flex size-16 items-center justify-center rounded-full bg-brand-ink text-sun">
              <MessageCircle className="size-8" aria-hidden />
            </span>
            <span>
              <span className="block font-display text-6xl font-black italic leading-[0.95] md:text-8xl">
                WhatsApp
              </span>
              <span className="mt-3 block text-lg font-bold">
                {settings.whatsappDisplay} · {tr(lang, "customer service")}
              </span>
              <span className="mt-1 block text-base">{tr(lang, "The quickest way to get an answer.")}</span>
            </span>
          </a>

          <ul className="grid list-none gap-5 lg:grid-rows-4 lg:gap-6">
            {options.map((o) => (
              <li key={o.key} data-reveal className="flex">
                <a
                  href={o.href}
                  {...(o.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`${tile} ground-blue w-full hover:bg-brand-deep`}
                >
                  <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-sun text-brand-ink">
                    {o.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-4xl font-extrabold italic leading-none">
                      {o.label}
                    </span>
                    <span className="mt-1 block break-words text-base font-medium text-white/90">
                      {o.detail}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section tone="deep" title={tr(lang, "Call an outlet")} intro={tr(lang, "Each pair of outlets has its own line.")}>
        <Reveal
          as="ul"
          className="list-none [&>li]:border-t-[3px] [&>li]:border-dashed [&>li]:border-white/30"
        >
          {callLines(outlets).map((l) => (
            <li key={l.tel} data-reveal>
              <a
                href={l.tel}
                className="group flex min-h-20 flex-col gap-1 py-5 transition-colors duration-150 hover:text-sun active:opacity-80 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <span className="font-display text-3xl font-extrabold italic leading-none md:text-4xl">
                  {l.label}
                </span>
                <span className="num inline-flex items-center gap-3 font-display text-4xl font-black italic leading-none text-sun md:text-6xl">
                  <Phone className="size-7 md:size-9" aria-hidden />
                  {l.display}
                </span>
              </a>
            </li>
          ))}
        </Reveal>
      </Section>

      <Section
        tone="white"
        title={tr(lang, "Our outlets")}
        intro={tr(lang, "Name, address and phone of every outlet. Tap a name for the map and directions.")}
      >
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {outlets.map((o) => (
            <li key={o.slug} className="rounded-2xl bg-brand-soft p-5">
              <h3 className="text-2xl">
                <Link href={ROUTES[lang].outlet(o.slug)} className="underline decoration-sun decoration-2 underline-offset-4">
                  Speedy Car Wash {o.name}
                </Link>
              </h3>
              <address className="mt-2 not-italic text-muted">{o.address}</address>
              <p className="mt-2">
                <a href={o.phoneTel} className="num font-bold text-brand">
                  {o.phoneDisplay}
                </a>
                <span className="text-muted"> · {trHours(lang, o.hours)}</span>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="soft">
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div>
            <h2 className="text-5xl sm:text-6xl md:text-7xl">{tr(lang, "Ask us anything")}</h2>
            <p className="mt-5 max-w-[46ch] text-lg text-muted md:text-xl">
              {process.env.SUPABASE_URL
                ? tr(lang, "Fill in the form and we will reply. For the quickest answer, use WhatsApp.")
                : tr(lang, "Fill in the form and tap send. Your message opens in WhatsApp, ready to send to our team.")}
            </p>
            <div aria-hidden className="rainbow-bands mt-8 h-2.5 w-32 rounded-full" />
          </div>
          <div className="rounded-(--radius-card) bg-paper p-5 shadow-card ring-1 ring-brand-line paper-grain sm:p-8">
            <ContactForm
              outlets={outlets.map((o) => ({ slug: o.slug, name: o.name }))}
              whatsappUrl={settings.whatsappUrl}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
