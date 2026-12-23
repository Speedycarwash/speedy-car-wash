import { Crumbs } from "@/components/seo/Crumbs";
import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "How Speedy Car Wash (Speedy Seven Sdn. Bhd.) handles the personal data you send through the contact form, under the Malaysian PDPA 2010.",
  alternates: alternatesFor("en", { en: "/privacy/" }),
};

const blocks: { heading: string; body: string[] }[] = [
  {
    heading: "Who we are",
    body: [
      "Speedy Seven Sdn. Bhd. (201801001423 (1263436-P)) runs Speedy Car Wash in Sabah and is the data controller for this website. This notice follows the Personal Data Protection Act 2010 (PDPA) of Malaysia.",
    ],
  },
  {
    heading: "What we collect",
    body: [
      "Only what you type into our contact form: your name, phone number, email address (optional), the outlet you mean and your message.",
    ],
  },
  {
    heading: "Why we collect it",
    body: ["To reply to your enquiry. We do not use it for anything else and we do not sell it."],
  },
  {
    heading: "Where it goes",
    body: [
      "When our enquiry inbox is switched on, your form is saved there for our team to read. When it is not, the form opens WhatsApp with your message ready to send, and nothing is stored on this website.",
    ],
  },
  {
    heading: "Cookies and analytics",
    body: [
      "We do not set advertising or tracking cookies. Our host, Vercel, may record basic technical data such as page requests so the site can run and stay secure.",
    ],
  },
  {
    heading: "How long we keep it",
    body: ["As long as needed to handle your enquiry."],
  },
  {
    heading: "Your rights",
    body: [
      "You can ask to see the personal data we hold about you, correct it or have it deleted. Email us at the address below and we will respond.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Crumbs lang="en" name="Privacy" path="/privacy/" />
      <PageHero eyebrow="Legal" title="Privacy notice" intro="Plain English, short and to the point." />
      <Section>
        <div className="mx-auto max-w-3xl space-y-8">
          {blocks.map((b) => (
            <div key={b.heading}>
              <h2 className="text-3xl">{b.heading}</h2>
              {b.body.map((p) => (
                <p key={p} className="mt-2 text-lg leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          ))}
          <p className="text-lg leading-relaxed">
            Questions or requests? Email{" "}
            <a className="font-bold underline" href="mailto:speedycarwashkk@gmail.com">
              speedycarwashkk@gmail.com
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
