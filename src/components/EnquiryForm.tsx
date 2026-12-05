"use client";

import Script from "next/script";
import { useState, type FormEvent } from "react";
import { track } from "@/lib/analytics";
import { site } from "@/lib/site";
import { CheckIcon } from "./icons";

export type FormKind = "quote" | "contact" | "parts";

type Props = {
  kind: FormKind;
  /** Pre-fills the crane field, e.g. "Kato KR-22H (2008), ref MC-014". */
  crane?: string;
  /** Options for the crane dropdown on the quote page. */
  craneOptions?: string[];
  title?: string;
  className?: string;
};

const turnstileKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export function EnquiryForm({ kind, crane, craneOptions, title, className = "" }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: new FormData(form) });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setState("sent");
      track("form_submit", { form: kind, page: window.location.pathname });
      form.reset();
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (state === "sent") {
    return (
      <div className={`rounded-lg border border-emerald-200 bg-emerald-50 p-6 ${className}`} role="status">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white"><CheckIcon className="h-5 w-5" /></span>
          <h3 className="text-xl font-bold">Thank you, we have your enquiry</h3>
        </div>
        <p className="mt-3 text-steel-700">Our team will contact you shortly. For a faster reply, message us on WhatsApp at {site.phoneDisplay}.</p>
        <button type="button" onClick={() => setState("idle")} className="mt-4 text-sm font-semibold text-brand-dark hover:underline">
          Send another enquiry
        </button>
      </div>
    );
  }

  const input = "w-full rounded-md border border-steel-200 bg-white px-3 py-2.5 text-sm focus:border-ink focus:outline-none";
  const label = "mb-1 block text-xs font-semibold text-steel-700";

  return (
    <form onSubmit={onSubmit} className={`rounded-lg border border-steel-100 bg-white p-6 shadow-sm ${className}`} noValidate={false}>
      {turnstileKey && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />}
      {title && <h3 className="mb-5 text-2xl font-bold">{title}</h3>}
      <input type="hidden" name="kind" value={kind} />
      {/* Honeypot: hidden from people, bots fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={label}>Your name *</span>
          <input name="name" required autoComplete="name" className={input} maxLength={100} />
        </label>
        <label className="block">
          <span className={label}>Phone / WhatsApp *</span>
          <input name="phone" required type="tel" autoComplete="tel" inputMode="tel" className={input} maxLength={30} placeholder="07X XXX XXXX" />
        </label>
        <label className="block sm:col-span-2">
          <span className={label}>Email{kind === "contact" ? " *" : " (optional)"}</span>
          <input name="email" type="email" autoComplete="email" required={kind === "contact"} className={input} maxLength={120} />
        </label>

        {kind === "quote" &&
          (craneOptions && craneOptions.length > 0 && !crane ? (
            <label className="block sm:col-span-2">
              <span className={label}>Crane you are interested in</span>
              <select name="crane" className={input} defaultValue="">
                <option value="">Not sure yet / something else</option>
                {craneOptions.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
          ) : (
            <label className="block sm:col-span-2">
              <span className={label}>Crane you are interested in</span>
              <input name="crane" defaultValue={crane} className={input} maxLength={160} placeholder="Brand, model, capacity" />
            </label>
          ))}

        {kind === "parts" && (
          <>
            <label className="block">
              <span className={label}>Machine (brand and model) *</span>
              <input name="machine" required className={input} maxLength={120} placeholder="e.g. Tadano TR-250M" />
            </label>
            <label className="block">
              <span className={label}>Part number (if known)</span>
              <input name="partNumber" className={input} maxLength={80} />
            </label>
            <label className="block sm:col-span-2">
              <span className={label}>Photo of the part (optional, max 5 MB)</span>
              <input name="photo" type="file" accept="image/*" className="block w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-steel-100 file:px-3 file:py-2 file:text-sm file:font-semibold" />
            </label>
          </>
        )}

        <label className="block sm:col-span-2">
          <span className={label}>{kind === "parts" ? "Which part do you need? *" : "Message"}</span>
          <textarea name="message" rows={4} required={kind === "parts"} className={input} maxLength={2000} />
        </label>
      </div>

      {turnstileKey && <div className="cf-turnstile mt-4" data-sitekey={turnstileKey} />}

      {state === "error" && (
        <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {error} You can also reach us on WhatsApp at {site.phoneDisplay}.
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-5 inline-flex w-full items-center justify-center rounded-md bg-brand px-5 py-3 font-semibold text-ink transition hover:bg-brand-dark disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? "Sending…" : kind === "parts" ? "Send parts enquiry" : kind === "quote" ? "Request a quote" : "Send message"}
      </button>
      <p className="mt-3 text-xs text-steel-500">We only use your details to reply to this enquiry. See our <a href="/privacy" className="underline">privacy policy</a>.</p>
    </form>
  );
}
