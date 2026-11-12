import type { Metadata } from "next";
import { alternatesFor } from "@/lib/seo";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/outlets/ContactForm";
import { getContent } from "@/lib/content";
import { callLines } from "@/lib/phones";

export const metadata: Metadata = {
  title: "Contact Car Wash Sabah: WhatsApp & Phone",
  description:
    "Reach Speedy Car Wash by WhatsApp 016-583 5885, outlet phone or email. Open daily 8AM to 8PM across 6 outlets in Sabah.",
  alternates: alternatesFor("en", { en: "/contacts/" }),
};

function FacebookMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden>
      <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V13h2.8v8h3.2z" />
    </svg>
  );
}

const cardBase =
  "flex min-h-24 items-center gap-4 rounded-(--radius-card) p-5 shadow-card transition-[transform,box-shadow,background-color] " +
  "duration-200 ease-(--ease-out-soft) hover:-translate-y-0.5 hover:shadow-lift active:scale-[0.98] " +
  "motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

export default async function ContactsPage() {
  const { settings, outlets } = await getContent();

  const options = [
    {
      key: "whatsapp",
      href: settings.whatsappUrl,
      label: "WhatsApp",
      detail: `${settings.whatsappDisplay} · customer service`,
      icon: <MessageCircle className="size-7" aria-hidden />,
      external: true,
      primary: true,
    },
    {
      key: "email",
      href: `mailto:${settings.email}`,
      label: "Email",
      detail: settings.email,
      icon: <Mail className="size-7" aria-hidden />,
    },
    {
      key: "facebook",
      href: settings.facebookUrl,
      label: "Facebook",
      detail: "Message or follow our page",
      icon: <FacebookMark />,
      external: true,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Contact us"
        intro={`Questions about a service or an outlet? Message us, or send an enquiry below. We are open ${settings.hours.replace(/^Daily\s+/i, "daily ")}.`}
      />

      <Section tone="soft">
        <Reveal as="ul" className="grid list-none gap-4 sm:grid-cols-2">
          {options.map((o) => (
            <li key={o.key} data-reveal>
              <a
                href={o.href}
                {...(o.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`${cardBase} ${
                  o.primary ? "bg-sun text-brand-ink hover:bg-sun-deep" : "bg-white text-brand-ink"
                }`}
              >
                <span
                  className={`inline-flex size-14 shrink-0 items-center justify-center rounded-full ${
                    o.primary ? "bg-brand-ink text-sun" : "bg-brand text-white"
                  }`}
                >
                  {o.icon}
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-3xl font-extrabold italic leading-none">
                    {o.label}
                  </span>
                  <span className="mt-1 block break-words text-base font-medium">{o.detail}</span>
                </span>
              </a>
            </li>
          ))}
        </Reveal>

        <h2 className="mt-12 text-4xl">Call an outlet</h2>
        <p className="mt-2 text-muted">Each pair of outlets has its own line.</p>
        <Reveal as="ul" className="mt-6 grid list-none gap-4 sm:grid-cols-3">
          {callLines(outlets).map((l) => (
            <li key={l.tel} data-reveal>
              <a href={l.tel} className={`${cardBase} bg-white text-brand-ink`}>
                <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                  <Phone className="size-7" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-2xl font-extrabold italic leading-none">
                    {l.label}
                  </span>
                  <span className="mt-1 block text-base font-medium tabular-nums">{l.display}</span>
                </span>
              </a>
            </li>
          ))}
        </Reveal>
      </Section>

      <Section
        eyebrow="Send an enquiry"
        title="Ask us anything"
        intro={
          process.env.SUPABASE_URL
            ? "Fill in the form and we will reply. For the quickest answer, use WhatsApp."
            : "Fill in the form and tap send. Your message opens in WhatsApp, ready to send to our team."
        }
      >
        <div className="max-w-2xl">
          <ContactForm
            outlets={outlets.map((o) => ({ slug: o.slug, name: o.name }))}
            whatsappUrl={settings.whatsappUrl}
          />
        </div>
      </Section>
    </>
  );
}
