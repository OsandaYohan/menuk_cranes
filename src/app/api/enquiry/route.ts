import { NextResponse, type NextRequest } from "next/server";
import { Resend } from "resend";
import { site } from "@/lib/site";

/**
 * Handles every form on the site (quote, contact, spare parts).
 * 1. Rejects bots (honeypot, and Cloudflare Turnstile when TURNSTILE_SECRET_KEY is set).
 * 2. Emails the enquiry to ENQUIRY_TO_EMAIL (default menukmotors@gmail.com) through Resend.
 * 3. Copies it to a Google Sheet when SHEETS_WEBHOOK_URL is set (see docs/forms.md).
 */

const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const kinds = { quote: "Quote request", contact: "Contact message", parts: "Spare parts enquiry" } as const;

const str = (v: FormDataEntryValue | null, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function verifyTurnstile(token: string, ip: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const data = (await res.json().catch(() => ({}))) as { success?: boolean };
  return Boolean(data.success);
}

export async function POST(req: NextRequest) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Invalid form data." }, { status: 400 });
  }

  // Honeypot filled in: pretend success so bots don't retry.
  if (str(form.get("website"))) return NextResponse.json({ ok: true });

  const kindRaw = str(form.get("kind"), 20);
  const kind = (kindRaw in kinds ? kindRaw : "contact") as keyof typeof kinds;
  const fields = {
    name: str(form.get("name"), 100),
    phone: str(form.get("phone"), 30),
    email: str(form.get("email"), 120),
    crane: str(form.get("crane"), 160),
    machine: str(form.get("machine"), 120),
    partNumber: str(form.get("partNumber"), 80),
    message: str(form.get("message"), 2000),
    page: req.headers.get("referer") ?? "",
  };

  if (!fields.name || !fields.phone) {
    return NextResponse.json({ error: "Please add your name and phone number." }, { status: 400 });
  }
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    return NextResponse.json({ error: "Please check your email address." }, { status: 400 });
  }

  const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0] ?? null;
  if (!(await verifyTurnstile(str(form.get("cf-turnstile-response"), 4096), ip))) {
    return NextResponse.json({ error: "Spam check failed. Please try again." }, { status: 400 });
  }

  const photo = form.get("photo");
  const attachments: { filename: string; content: Buffer }[] = [];
  if (photo instanceof File && photo.size > 0) {
    if (photo.size > MAX_PHOTO_BYTES) return NextResponse.json({ error: "The photo is larger than 5 MB." }, { status: 400 });
    if (!photo.type.startsWith("image/")) return NextResponse.json({ error: "Please attach an image file." }, { status: 400 });
    attachments.push({ filename: photo.name || "part-photo.jpg", content: Buffer.from(await photo.arrayBuffer()) });
  }

  const labels: Record<string, string> = {
    name: "Name", phone: "Phone / WhatsApp", email: "Email", crane: "Crane", machine: "Machine",
    partNumber: "Part number", message: "Message", page: "Sent from",
  };
  const rows = Object.entries(fields).filter(([, v]) => v);
  const subject = `${kinds[kind]}: ${fields.crane || fields.machine || fields.name}`;
  const html = `<h2 style="font-family:sans-serif">${esc(kinds[kind])}</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#555;vertical-align:top">${labels[k]}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>${attachments.length ? "<p style='font-family:sans-serif'>Photo attached.</p>" : ""}`;
  const text = rows.map(([k, v]) => `${labels[k]}: ${v}`).join("\n");

  const results = await Promise.allSettled([sendEmail({ subject, html, text, replyTo: fields.email || undefined, attachments }), copyToSheet({ kind: kinds[kind], ...fields, hasPhoto: attachments.length > 0 })]);
  const [mail, sheet] = results;

  const mailOk = mail.status === "fulfilled" && mail.value;
  const sheetOk = sheet.status === "fulfilled" && sheet.value;
  if (mail.status === "rejected") console.error("[enquiry] email failed", mail.reason);
  if (sheet.status === "rejected") console.error("[enquiry] sheet copy failed", sheet.reason);

  if (!mailOk && !sheetOk) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] no email or sheet configured; enquiry was:\n" + text);
      return NextResponse.json({ ok: true, dev: true });
    }
    return NextResponse.json({ error: "We could not send your enquiry right now." }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}

async function sendEmail(msg: { subject: string; html: string; text: string; replyTo?: string; attachments: { filename: string; content: Buffer }[] }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from: process.env.ENQUIRY_FROM_EMAIL || `${site.name} Website <onboarding@resend.dev>`,
    to: (process.env.ENQUIRY_TO_EMAIL || site.email).split(",").map((s) => s.trim()),
    subject: msg.subject,
    html: msg.html,
    text: msg.text,
    replyTo: msg.replyTo,
    attachments: msg.attachments,
  });
  if (error) throw new Error(error.message);
  return true;
}

async function copyToSheet(row: Record<string, unknown>) {
  const url = process.env.SHEETS_WEBHOOK_URL;
  if (!url) return false;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...row, receivedAt: new Date().toISOString(), secret: process.env.SHEETS_WEBHOOK_SECRET ?? "" }),
  });
  if (!res.ok) throw new Error(`Sheet webhook returned ${res.status}`);
  return true;
}
