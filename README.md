# Menuk Cranes website

Sales site for Menuk Cranes, importer of used Kato, Tadano and Kobelco cranes from Japan. Built with Next.js 16 (App Router, Cache Components), Tailwind CSS 4 and Sanity, hosted on Vercel.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in at least NEXT_PUBLIC_SANITY_PROJECT_ID
npm run dev                  # http://localhost:3000, Studio at /studio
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
| Forms | `src/components/EnquiryForm.tsx`, `src/app/api/enquiry/route.ts` |
| Old URL redirects | `next.config.ts` |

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

Crane and project photos are uploaded in the Studio. Fixed photos (hero, headers, yard) go in `public/images/` and are passed to `ImageSlot` as `image="/images/…"`.

## Deploy

Import the repo in Vercel, add the variables from `.env.example`, then follow `docs/sanity.md` and `docs/forms.md`.
