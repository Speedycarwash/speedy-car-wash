"use server";

import { createClient } from "@supabase/supabase-js";
import { getContent } from "@/lib/content";

export type ContactField = "name" | "phone" | "email" | "outlet" | "message" | "consent";

export type ContactState = {
  status: "idle" | "success" | "error";
  /** Friendly summary shown above the form. */
  message?: string;
  fieldErrors?: Partial<Record<ContactField, string>>;
  /** Echoed back on failure so the form keeps what the visitor typed. */
  values?: Partial<Record<"name" | "phone" | "email" | "outlet" | "message", string>>;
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

  const name = text(formData, "name");
  const phone = text(formData, "phone");
  const email = text(formData, "email");
  const outletValue = text(formData, "outlet");
  const message = text(formData, "message");
  const consent = formData.get("consent") === "on";

  const { outlets, settings } = await getContent();
  const outletMatch = outlets.find((o) => o.slug === outletValue);

  const fieldErrors: ContactState["fieldErrors"] = {};

  if (name.length < LIMITS.name.min) fieldErrors.name = "Please enter your name.";
  else if (name.length > LIMITS.name.max)
    fieldErrors.name = `Please keep your name under ${LIMITS.name.max} characters.`;

  if (phone.length < LIMITS.phone.min || phone.length > LIMITS.phone.max)
    fieldErrors.phone = `Please enter a phone number between ${LIMITS.phone.min} and ${LIMITS.phone.max} characters.`;
  else if (!/^[0-9+()\-\s.]+$/.test(phone))
    fieldErrors.phone = "Phone numbers can only include digits, spaces, + and -.";

  if (email) {
    if (email.length > LIMITS.email.max)
      fieldErrors.email = `Please keep your email under ${LIMITS.email.max} characters.`;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      fieldErrors.email = "Please enter a valid email address, or leave it blank.";
  }

  if (outletValue && outletValue !== NOT_SURE && !outletMatch)
    fieldErrors.outlet = "Please choose an outlet from the list.";

  if (message.length < LIMITS.message.min) fieldErrors.message = "Please type your message.";
  else if (message.length > LIMITS.message.max)
    fieldErrors.message = `Please keep your message under ${LIMITS.message.max} characters.`;

  if (!consent) fieldErrors.consent = "Please tick the box so we can reply to you.";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please check the highlighted fields and try again.",
      fieldErrors,
      values: { name, phone, email, outlet: outletValue, message },
    };
  }

  const failure: ContactState = {
    status: "error",
    message:
      "Sorry, we couldn't send your enquiry just now. Please message us on WhatsApp instead and we will help you there.",
    whatsappUrl: settings.whatsappUrl,
    values: { name, phone, email, outlet: outletValue, message },
  };

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.error("[contacts] Supabase env vars are missing; enquiry not stored.");
    return failure;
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
