"use client";
// Enquiry form. Server-side validation lives in app/contacts/actions.ts; this component
// only renders its results (field errors, delivery failure, success) and manages focus.
import { useActionState, useEffect, useRef } from "react";
import { CircleAlert, CircleCheck, LoaderCircle, Send } from "lucide-react";
import { submitEnquiry, type ContactField, type ContactState } from "@/app/contacts/actions";
import { tr } from "@/lib/ui-text";
import { useLang } from "@/lib/ui-text/use-lang";

type OutletOption = { slug: string; name: string };

const initialState: ContactState = { status: "idle" };

const inputCls =
  "block min-h-12 w-full rounded-xl border-2 border-brand-ink/25 bg-white px-4 py-3 transition-[border-color,box-shadow] duration-150 hover:border-brand-ink/50 motion-reduce:transition-none text-base text-brand-ink " +
  "placeholder:text-muted focus-visible:border-brand focus-visible:shadow-[0_0_0_4px_var(--color-sun)] focus-visible:outline-none " +
  "aria-[invalid=true]:border-danger";

export function ContactForm({
  outlets,
  whatsappUrl,
}: {
  outlets: OutletOption[];
  whatsappUrl: string;
}) {
  const [state, action, pending] = useActionState(submitEnquiry, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const lang = useLang();

  useEffect(() => {
    if (state.status === "success") {
      successRef.current?.focus();
    } else if (state.status === "error") {
      const firstInvalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      (firstInvalid ?? alertRef.current)?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-(--radius-card) border-[3px] border-success bg-white p-6 outline-none focus-visible:outline-brand"
      >
        <p className="flex items-center gap-2 font-display text-3xl font-extrabold italic text-success">
          <CircleCheck className="size-7" aria-hidden />
          {tr(lang, "Thank you!")}
        </p>
        <p className="mt-2 text-base text-brand-ink">
          {tr(lang, "We have received your enquiry and will reply using the details you gave us.")}
        </p>
      </div>
    );
  }

  const errors = state.fieldErrors ?? {};
  const values = state.values ?? {};

  const fieldProps = (f: ContactField) => ({
    "aria-invalid": errors[f] ? (true as const) : undefined,
    "aria-describedby": errors[f] ? `${f}-error` : undefined,
  });
  const err = (f: ContactField) =>
    errors[f] ? (
      <p id={`${f}-error`} className="mt-1.5 flex gap-1.5 text-base font-medium text-danger">
        <CircleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
        {errors[f]}
      </p>
    ) : null;

  return (
    <form ref={formRef} action={action} noValidate className="space-y-5">
      <input type="hidden" name="lang" value={lang} />
      {state.status === "error" && state.message && (
        <div
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          className="rounded-xl border-2 border-danger bg-white p-4 text-base text-brand-ink outline-none"
        >
          <p className="font-semibold text-danger">{state.message}</p>
          {state.whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-12 items-center font-bold text-brand underline underline-offset-4"
            >
              {tr(lang, "Message us on WhatsApp")}
            </a>
          )}
        </div>
      )}

      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-extrabold uppercase tracking-[0.12em]">
          {tr(lang, "Your name")}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={100}
          required
          defaultValue={values.name}
          className={inputCls}
          {...fieldProps("name")}
        />
        {err("name")}
      </div>

      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-extrabold uppercase tracking-[0.12em]">
          {tr(lang, "Phone number")}
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={30}
          required
          defaultValue={values.phone}
          className={inputCls}
          {...fieldProps("phone")}
        />
        {err("phone")}
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-extrabold uppercase tracking-[0.12em]">
          {tr(lang, "Email")} <span className="font-normal text-muted">{tr(lang, "(optional)")}</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={200}
          defaultValue={values.email}
          className={inputCls}
          {...fieldProps("email")}
        />
        {err("email")}
      </div>

      <div>
        <label htmlFor="outlet" className="mb-1.5 block text-sm font-extrabold uppercase tracking-[0.12em]">
          {tr(lang, "Which outlet is this about?")}
        </label>
        <select
          id="outlet"
          name="outlet"
          defaultValue={values.outlet || "not-sure"}
          className={inputCls}
          {...fieldProps("outlet")}
        >
          <option value="not-sure">{tr(lang, "Not sure")}</option>
          {outlets.map((o) => (
            <option key={o.slug} value={o.slug}>
              {o.name}
            </option>
          ))}
        </select>
        {err("outlet")}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-extrabold uppercase tracking-[0.12em]">
          {tr(lang, "Your message")}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          maxLength={2000}
          required
          defaultValue={values.message}
          className={`${inputCls} resize-y`}
          {...fieldProps("message")}
        />
        {err("message")}
      </div>

      {/* Honeypot: hidden from sight and assistive tech. Bots fill it, people do not. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">{tr(lang, "Leave this field empty")}</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="consent" className="flex min-h-12 cursor-pointer items-start gap-3 text-base">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            required
            className="mt-0.5 size-6 shrink-0 cursor-pointer accent-brand"
            defaultChecked={values.consent === "on"}
            {...fieldProps("consent")}
          />
          <span>
            {tr(lang, "I agree that Speedy Car Wash may store my details to reply to this enquiry.")}
          </span>
        </label>
        {err("consent")}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="bevel inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-sun px-8 text-lg font-bold text-brand-ink transition-[transform,background-color] duration-150 hover:bg-sun-deep active:translate-y-px active:scale-[0.97] disabled:cursor-wait disabled:opacity-70 motion-reduce:transition-none motion-reduce:active:scale-100 sm:w-auto"
      >
        {pending ? (
          <>
            <LoaderCircle className="size-5 animate-spin motion-reduce:animate-none" aria-hidden />
            {tr(lang, "Sending…")}
          </>
        ) : (
          <>
            <Send className="size-5" aria-hidden />
            {tr(lang, "Send enquiry")}
          </>
        )}
      </button>
    </form>
  );
}
