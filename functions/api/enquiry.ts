/**
 * Cloudflare Pages Function: POST /api/enquiry
 * Handles every form on the site (quote, contact, spare parts).
 * 1. Rejects bots (honeypot, and Cloudflare Turnstile when TURNSTILE_SECRET_KEY is set).
 * 2. Emails the enquiry to ENQUIRY_TO_EMAIL (default menukmotors@gmail.com) through the Resend API.
 * 3. Copies it to a Google Sheet when SHEETS_WEBHOOK_URL is set (see docs/forms.md).
 * Env vars are set in Cloudflare Pages → Settings → Variables and secrets.
 */

type Env = {
  RESEND_API_KEY?: string;
  ENQUIRY_TO_EMAIL?: string;
  ENQUIRY_FROM_EMAIL?: string;
  SHEETS_WEBHOOK_URL?: string;
  SHEETS_WEBHOOK_SECRET?: string;
  TURNSTILE_SECRET_KEY?: string;
};

type Context = { request: Request; env: Env; waitUntil(p: Promise<unknown>): void };

const DEFAULT_TO = "menukmotors@gmail.com";
const MAX_PHOTO_BYTES = 5 * 1024 * 1024;
const kinds = { quote: "Quote request", contact: "Contact message", parts: "Spare parts enquiry" } as const;
const labels: Record<string, string> = {
  name: "Name", phone: "Phone / WhatsApp", email: "Email", crane: "Crane", machine: "Machine",
  partNumber: "Part number", message: "Message", page: "Sent from",
};

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });
const str = (v: FormDataEntryValue | null, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function toBase64(buf: ArrayBuffer) {
  const bytes = new Uint8Array(buf);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

async function verifyTurnstile(env: Env, token: string, ip: string | null) {
  if (!env.TURNSTILE_SECRET_KEY) return true;
  if (!token) return false;
  const body = new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token });
  if (ip) body.set("remoteip", ip);
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const data = (await res.json().catch(() => ({}))) as { success?: boolean };
  return Boolean(data.success);
}

async function sendEmail(env: Env, msg: { subject: string; html: string; text: string; replyTo?: string; attachments: { filename: string; content: string }[] }) {
  if (!env.RESEND_API_KEY) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.ENQUIRY_FROM_EMAIL || "Menuk Cranes Website <onboarding@resend.dev>",
      to: (env.ENQUIRY_TO_EMAIL || DEFAULT_TO).split(",").map((s) => s.trim()),
      subject: msg.subject,
      html: msg.html,
      text: msg.text,
      reply_to: msg.replyTo,
      attachments: msg.attachments.length ? msg.attachments : undefined,
    }),
  });
  if (!res.ok) throw new Error(`Resend returned ${res.status}: ${await res.text()}`);
  return true;
}

async function copyToSheet(env: Env, row: Record<string, unknown>) {
  if (!env.SHEETS_WEBHOOK_URL) return false;
  const res = await fetch(env.SHEETS_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...row, receivedAt: new Date().toISOString(), secret: env.SHEETS_WEBHOOK_SECRET ?? "" }),
  });
  if (!res.ok) throw new Error(`Sheet webhook returned ${res.status}`);
  return true;
}

export const onRequestPost = async ({ request, env }: Context): Promise<Response> => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "Invalid form data." }, 400);
  }

  // Honeypot filled in: pretend success so bots don't retry.
  if (str(form.get("website"))) return json({ ok: true });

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
    page: request.headers.get("referer") ?? "",
  };

  if (!fields.name || !fields.phone) return json({ error: "Please add your name and phone number." }, 400);
  if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) return json({ error: "Please check your email address." }, 400);

  const ip = request.headers.get("cf-connecting-ip");
  if (!(await verifyTurnstile(env, str(form.get("cf-turnstile-response"), 4096), ip))) {
    return json({ error: "Spam check failed. Please try again." }, 400);
  }

  const photo = form.get("photo");
  const attachments: { filename: string; content: string }[] = [];
  if (photo && typeof photo !== "string" && photo.size > 0) {
    if (photo.size > MAX_PHOTO_BYTES) return json({ error: "The photo is larger than 5 MB." }, 400);
    if (!photo.type.startsWith("image/")) return json({ error: "Please attach an image file." }, 400);
    attachments.push({ filename: photo.name || "part-photo.jpg", content: toBase64(await photo.arrayBuffer()) });
  }

  const rows = Object.entries(fields).filter(([, v]) => v);
  const subject = `${kinds[kind]}: ${fields.crane || fields.machine || fields.name}`;
  const html = `<h2 style="font-family:sans-serif">${esc(kinds[kind])}</h2><table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#555;vertical-align:top">${labels[k]}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>${attachments.length ? "<p style='font-family:sans-serif'>Photo attached.</p>" : ""}`;
  const text = rows.map(([k, v]) => `${labels[k]}: ${v}`).join("\n");

  const [mail, sheet] = await Promise.allSettled([
    sendEmail(env, { subject, html, text, replyTo: fields.email || undefined, attachments }),
    copyToSheet(env, { kind: kinds[kind], ...fields, hasPhoto: attachments.length > 0 }),
  ]);
  if (mail.status === "rejected") console.error("[enquiry] email failed", mail.reason);
  if (sheet.status === "rejected") console.error("[enquiry] sheet copy failed", sheet.reason);

  const delivered = (mail.status === "fulfilled" && mail.value) || (sheet.status === "fulfilled" && sheet.value);
  if (!delivered) return json({ error: "We could not send your enquiry right now." }, 503);
  return json({ ok: true });
};
