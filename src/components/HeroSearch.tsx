import { brands, craneTypes } from "@/lib/options";

/** Plain GET form so it works without JavaScript; lands on /cranes with filters in the URL. */
export function HeroSearch() {
  const select = "w-full rounded-md border-0 bg-white px-3 py-3 text-sm text-ink focus:ring-2 focus:ring-brand focus:outline-none";
  return (
    <form action="/cranes" method="get" className="grid gap-2 rounded-lg bg-white/10 p-2 backdrop-blur sm:grid-cols-[1fr_1fr_1fr_auto]">
      <label>
        <span className="sr-only">Brand</span>
        <select name="brand" className={select} defaultValue="">
          <option value="">Any brand</option>
          {brands.map((b) => <option key={b.value} value={b.value}>{b.title}</option>)}
        </select>
      </label>
      <label>
        <span className="sr-only">Type</span>
        <select name="type" className={select} defaultValue="">
          <option value="">Any type</option>
          {craneTypes.map((t) => <option key={t.value} value={t.value}>{t.title}</option>)}
        </select>
      </label>
      <label>
        <span className="sr-only">Capacity</span>
        <select name="capacity" className={select} defaultValue="">
          <option value="">Any capacity</option>
          <option value="0-25">Up to 25 t</option>
          <option value="25-50">25 to 50 t</option>
          <option value="50-100">50 to 100 t</option>
          <option value="100-">Over 100 t</option>
        </select>
      </label>
      <button type="submit" className="rounded-md bg-brand px-6 py-3 text-sm font-bold text-ink hover:bg-brand-dark">
        Search cranes
      </button>
    </form>
  );
}
