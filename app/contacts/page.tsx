import { Crumbs } from "@/components/seo/Crumbs";
import type { Metadata } from "next";
import { ContactBody } from "@/components/contact/ContactBody";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Car Wash Sabah: WhatsApp & Phone",
  description:
    "Reach Speedy Car Wash by WhatsApp 016-583 5885, outlet phone or email. Open daily 8AM to 8PM across 6 outlets in Sabah.",
  alternates: alternatesFor("en", { en: "/contacts/", ms: "/ms/hubungi/", zh: "/zh/contacts/" }),
};

export default function ContactsPage() {
  return (
    <>
      <Crumbs lang="en" name="Contact" path="/contacts/" />
      <ContactBody lang="en" />
    </>
  );
}
