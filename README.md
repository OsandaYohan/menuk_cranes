# Menuk Cranes website

Sales site for Menuk Cranes, importer of used Kato, Tadano and Kobelco cranes from Japan. Built with Next.js 16 (App Router, static export), Tailwind CSS 4 and Sanity, hosted free on Cloudflare Pages.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in at least NEXT_PUBLIC_SANITY_PROJECT_ID
npm run dev                  # http://localhost:3000, Studio at /studio
npm run build                # static site in out/
npx wrangler pages dev out   # serve out/ with the enquiry function and _redirects, like Cloudflare
```

Without a Sanity project ID the site still runs and shows empty stock states.

## Where things live

| What | Where |
| --- | --- |
| Pages | `src/app/(site)/` |
| Crane stock admin (Sanity Studio) | `/studio`, config in `sanity.config.ts`, schemas in `src/sanity/schemaTypes/` |
| Contact details, nav | `src/lib/site.ts` |
| Fixed copy (FAQ, services, brand blurbs) | `src/lib/content.ts` |
| Brand, type and status lists | `src/lib/options.ts` |
| Forms | `src/components/EnquiryForm.tsx`, `functions/api/enquiry.ts` (Cloudflare Pages Function) |
| Old URL redirects, Studio rewrite | `public/_redirects` |

## Site rules

- Sales only, no rentals.
- No prices anywhere: every crane shows "Contact for price". The crane schema has no price field.
- No stats, counters, testimonials or dummy data until real ones are supplied.
- English only.

## Photos (phase 2)

Every image slot renders a neutral placeholder at its final ratio until a photo is added, so the layout does not change.

| Slot | Ratio | Upload size |
| --- | --- | --- |
| Hero (Home, About) | 16:9, 4:5 on mobile | 2400 × 1350 |
| Page header | 3:1 | 2400 × 800 |
| Crane main and gallery | 4:3 | 1600 × 1200 |
| Projects, yard, team, services | 3:2 | 1800 × 1200 |
| Spare parts category | 1:1 | 800 × 800 |
| Brand logo | transparent PNG or SVG | 400 wide |

Crane and project photos are uploaded in the Studio. Fixed photos (hero, page headers, yard, services, spare parts) currently use temporary Unsplash photos and are replaced in the Studio under **Website photos** (see `docs/temporary-photos.md`). Crane and project slots keep the neutral placeholder until real photos are uploaded.

## Deploy (Cloudflare Pages)

- Build command `npm run build`, output directory `out`, Node 20 or newer (`NODE_VERSION=22`).
- Add the variables from `.env.example` in Pages → Settings → Variables and secrets.
- Crane data is read from Sanity during the build. A Sanity webhook calls a Pages deploy hook so the site rebuilds when staff publish. See `docs/sanity.md` and `docs/forms.md`.
