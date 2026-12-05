# Sanity setup (crane stock admin)

Menuk Cranes staff manage stock in Sanity Studio, which runs inside the website at **/studio**.

## One-time setup

1. Create a free project at <https://www.sanity.io/manage> (dataset `production`).
2. Add the project ID to Vercel as `NEXT_PUBLIC_SANITY_PROJECT_ID` (and `.env.local` for local work).
3. In the Sanity project, **API → CORS origins**: add `http://localhost:3000` and the live site URL, with "Allow credentials" ticked.
4. **Members**: invite each Menuk Cranes employee with the *Editor* role.
5. **API → Webhooks**: create a webhook so the site updates as soon as staff publish:
   - URL: `https://<site>/api/revalidate`
   - Dataset: `production`, Trigger on: create, update, delete
   - Filter: `_type in ["crane", "project"]`
   - Projection: `{_type, slug}`
   - Secret: a long random string, also set in Vercel as `SANITY_REVALIDATE_SECRET`
6. Optional: load the three cranes from the current site as starting stock (specs only, no photos):
   `npx sanity dataset import sanity-seed/existing-cranes.ndjson production`
   Check their status and details before launch; delete any that are no longer in stock.

## Adding a crane (for staff)

Open `/studio`, choose **Cranes in stock → +**, fill in brand, model, year, status and type, click **Generate** next to Web address, add specs and photos, then **Publish**.

- Photos: landscape 4:3, 1600 × 1200 px. Main photo is the front three-quarter view; add 6 to 15 gallery photos.
- Never enter a price: the site always shows "Contact for price".
- When a crane is sold, set Status to **Sold**. It moves to the Sold page instead of disappearing.
- Tick **Show on home page** for up to 6 cranes to feature.
