# Enquiry forms

All forms (Get a Quote, crane page quote, Contact, Spare Parts) post to `/api/enquiry`, a Cloudflare Pages Function in `functions/api/enquiry.ts`. Its settings are read from Cloudflare Pages → Settings → Variables and secrets (add secrets as encrypted). It does not run under `next dev`; use `npx wrangler pages dev out` after `npm run build` to test it locally.

1. **Email** via [Resend](https://resend.com): set `RESEND_API_KEY`. Verify the `menukcranes.com` domain in Resend (DNS records in Cloudflare) and set `ENQUIRY_FROM_EMAIL` to an address on it. Enquiries go to `ENQUIRY_TO_EMAIL` (default menukmotors@gmail.com); replying answers the customer directly.
2. **Google Sheet copy** (optional, so no lead is lost): create a Sheet, then Extensions → Apps Script, paste the script below, Deploy → Web app (execute as you, access: anyone), and put the URL in `SHEETS_WEBHOOK_URL` and the secret in `SHEETS_WEBHOOK_SECRET`.
3. **Spam**: a hidden honeypot field is always on. For Cloudflare Turnstile, set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`.

If neither email nor the Sheet is configured, the form shows an error and points people to WhatsApp.

```js
const SECRET = "same value as SHEETS_WEBHOOK_SECRET";
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.secret !== SECRET) return ContentService.createTextOutput("forbidden");
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(["Received", "Type", "Name", "Phone", "Email", "Crane", "Machine", "Part number", "Message", "Photo", "Page"]);
  sheet.appendRow([d.receivedAt, d.kind, d.name, d.phone, d.email, d.crane, d.machine, d.partNumber, d.message, d.hasPhoto ? "yes (see email)" : "", d.page]);
  return ContentService.createTextOutput("ok");
}
```

## Analytics

Google Tag Manager `GTM-5WGNM5QQ` is kept. The site pushes these `dataLayer` events; add GTM triggers on them to count conversions: `whatsapp_click`, `phone_click`, `email_click`, `form_submit` (with `form`: quote, contact or parts).
