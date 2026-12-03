"use server";

import { redirect } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { getContent } from "@/lib/content";
import { tr } from "@/lib/ui-text";

export type ContactField = "name" | "phone" | "email" | "outlet" | "message" | "consent";

export type ContactState = {
  status: "idle" | "success" | "error";
  /** Friendly summary shown above the form. */
  message?: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
  /** Echoed back on failure so the form keeps what the visitor typed. */
  values?: Partial<Record<"name" | "phone" | "email" | "outlet" | "message" | "consent", string>>;
  /** Set on a delivery failure so the UI can point to WhatsApp. */
  whatsappUrl?: string;
};

const LIMITS = {
  name: { min: 1, max: 100 },
  phone: { min: 6, max: 30 },
  email: { max: 200 },
  outlet: { max: 50 },
  message: { min: 1, max: 2000 },
} as const;

const NOT_SURE = "not-sure";

function text(formData: FormData, key: string): string {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export async function submitEnquiry(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field. Pretend it worked.
  if (text(formData, "website") !== "") {
    return { status: "success" };
  }

  const raw = text(formData, "lang");
  const lang = raw === "ms" || raw === "zh" ? raw : "en";

  const name = text(formData, "name");
  const phone = text(formData, "phone");
  const email = text(formData, "email");
  const outletValue = text(formData, "outlet");
  const message = text(formData, "message");
  const consent = formData.get("consent") === "on";

  const { outlets, settings } = await getContent();
  const outletMatch = outlets.find((o) => o.slug === outletValue);

  const fieldErrors: ContactState["fieldErrors"] = {};

  if (name.length < LIMITS.name.min) fieldErrors.name = tr(lang, "Please enter your name.");
  else if (name.length > LIMITS.name.max)
    fieldErrors.name = tr(lang, "Please keep your name under {max} characters.", { max: LIMITS.name.max });

  if (phone.length < LIMITS.phone.min || phone.length > LIMITS.phone.max)
    fieldErrors.phone = tr(lang, "Please enter a phone number between {min} and {max} characters.", { min: LIMITS.phone.min, max: LIMITS.phone.max });
  else if (!/^[0-9+()\-\s.]+$/.test(phone))
    fieldErrors.phone = tr(lang, "Phone numbers can only include digits, spaces, + and -.");
  else if (phone.replace(/\D/g, "").length < 6)
    fieldErrors.phone = tr(lang, "Please enter a valid phone number.");

  if (email) {
    if (email.length > LIMITS.email.max)
      fieldErrors.email = tr(lang, "Please keep your email under {max} characters.", { max: LIMITS.email.max });
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      fieldErrors.email = tr(lang, "Please enter a valid email address, or leave it blank.");
  }

  if (outletValue && outletValue !== NOT_SURE && !outletMatch)
    fieldErrors.outlet = tr(lang, "Please choose an outlet from the list.");

  if (message.length < LIMITS.message.min) fieldErrors.message = tr(lang, "Please type your message.");
  else if (message.length > LIMITS.message.max)
    fieldErrors.message = tr(lang, "Please keep your message under {max} characters.", { max: LIMITS.message.max });

  if (!consent) fieldErrors.consent = tr(lang, "Please tick the box so we can reply to you.");

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: tr(lang, "Please check the highlighted fields and try again."),
      fieldErrors,
      values: { name, phone, email, outlet: outletValue, message, consent: consent ? "on" : "" },
    };
  }

  const failure: ContactState = {
    status: "error",
    message:
      tr(lang, "Sorry, we couldn't send your enquiry just now. Please message us on WhatsApp instead and we will help you there."),
    whatsappUrl: settings.whatsappUrl,
    values: { name, phone, email, outlet: outletValue, message, consent: "on" },
  };

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    // No database configured yet: hand the enquiry to WhatsApp, pre-filled.
    const lines = [
      tr(lang, "Hi Speedy Car Wash, I have an enquiry."),
      tr(lang, "Name: {value}", { value: name }),
      tr(lang, "Phone: {value}", { value: phone }),
      email ? tr(lang, "Email: {value}", { value: email }) : "",
      outletMatch ? tr(lang, "Outlet: {value}", { value: outletMatch.name }) : "",
      "",
      message,
    ].filter((l, i, a) => l !== "" || (i > 0 && a[i - 1] !== ""));
    redirect(`${settings.whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`);
  }

  try {
    // Fresh client per request (no caching). Anon role may INSERT only, so no .select().
    const db = createClient(url, key, { auth: { persistSession: false } });
    const { error } = await db.from("enquiries").insert({
      name,
      phone,
      email: email || null,
      outlet: outletMatch ? outletMatch.name.slice(0, LIMITS.outlet.max) : null,
      message,
    });
    if (error) {
      console.error("[contacts] Enquiry insert failed:", error.code, error.message);
      return failure;
    }
  } catch (e) {
    console.error("[contacts] Enquiry insert threw:", e);
    return failure;
  }

  return { status: "success" };
}
