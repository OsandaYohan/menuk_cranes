# Sanity setup (crane stock admin)

Menuk Cranes staff manage stock in Sanity Studio, which runs inside the website at **/studio**.

## One-time setup

1. Create a free project at <https://www.sanity.io/manage> (dataset `production`).
2. Add the project ID in Cloudflare Pages → Settings → Variables and secrets as `NEXT_PUBLIC_SANITY_PROJECT_ID` (and in `.env.local` for local work).
3. In the Sanity project, **API → CORS origins**: add `http://localhost:3000` and the live site URL, with "Allow credentials" ticked.
4. **Members**: invite each Menuk Cranes employee with the *Editor* role.
5. **Rebuild on publish.** The site is static, so it is rebuilt whenever staff publish:
   - In Cloudflare Pages → the project → Settings → Builds → **Deploy hooks**, create a hook for the production branch and copy its URL.
   - In Sanity → **API → Webhooks**, create a webhook: URL = the deploy hook URL, HTTP method POST, dataset `production`, trigger on create, update and delete, filter `_type in ["crane", "project"]`.
   - A rebuild takes a few minutes, so changes appear on the site shortly after publishing.
6. Optional: load the three cranes from the current site as starting stock (specs only, no photos):
   `npx sanity dataset import sanity-seed/existing-cranes.ndjson production`
   Check their status and details before launch; delete any that are no longer in stock.

## Replacing website photos (for staff)

Open `/studio` → **Website photos**. Each field is one photo on the site (home banner, page headers, services, spare parts and so on). Upload a photo, set the focus point, and Publish. Empty fields keep the temporary photo listed in `docs/temporary-photos.md`.

## Adding a crane (for staff)

Open `/studio` (for example https://menukcranes.com/studio), choose **Cranes in stock → +**, fill in brand, model, year, status and type, click **Generate** next to Web address, add specs and photos, then **Publish**.

- Photos: landscape 4:3, 1600 × 1200 px. Main photo is the front three-quarter view; add 6 to 15 gallery photos.
- Never enter a price: the site always shows "Contact for price".
- When a crane is sold, set Status to **Sold**. It moves to the Sold page instead of disappearing.
- Tick **Show on home page** for up to 6 cranes to feature.
- After publishing, the site updates in a few minutes (it rebuilds automatically).
