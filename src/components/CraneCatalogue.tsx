"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { craneName } from "@/lib/crane";
import { brands, craneTypes, statuses, type Brand } from "@/lib/options";
import type { CraneCard as CraneCardT } from "@/lib/types";
import { CraneCard } from "./CraneCard";
import { EmptyStock } from "./EmptyStock";

/** Capacity filter buckets in tonnes. */
const capacityRanges = [
  { value: "0-25", label: "Up to 25 t", min: 0, max: 25 },
  { value: "25-50", label: "25 to 50 t", min: 25, max: 50 },
  { value: "50-100", label: "50 to 100 t", min: 50, max: 100 },
  { value: "100-", label: "Over 100 t", min: 100, max: Infinity },
] as const;

const sorts = [
  { value: "newest", label: "Newest listings" },
  { value: "capacity-desc", label: "Capacity: high to low" },
  { value: "capacity-asc", label: "Capacity: low to high" },
  { value: "year-desc", label: "Year: newest first" },
] as const;

const liveStatuses = statuses.filter((s) => s.value !== "sold");

type Props = {
  cranes: CraneCardT[];
  /** Locks the brand filter, used on /cranes/kato etc. */
  lockedBrand?: Brand;
};

export function CraneCatalogue({ cranes, lockedBrand }: Props) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const brand = lockedBrand ?? params.get("brand") ?? "";
  const type = params.get("type") ?? "";
  const capacity = params.get("capacity") ?? "";
  const yearFrom = params.get("year") ?? "";
  const status = params.get("status") ?? "";
  const q = params.get("q") ?? "";
  const sort = params.get("sort") ?? "newest";

  const stock = useMemo(() => cranes.filter((c) => c.status !== "sold"), [cranes]);
  const years = useMemo(
    () => [...new Set(stock.map((c) => c.year).filter((y): y is number => !!y))].sort((a, b) => b - a),
    [stock],
  );

  const results = useMemo(() => {
    const range = capacityRanges.find((r) => r.value === capacity);
    const needle = q.trim().toLowerCase().replace(/[\s-]/g, "");
    const list = stock.filter((c) => {
      if (brand && c.brand !== brand) return false;
      if (type && c.craneType !== type) return false;
      if (status && c.status !== status) return false;
      if (yearFrom && (!c.year || c.year < Number(yearFrom))) return false;
      if (range) {
        if (c.capacityTonnes == null) return false;
        if (c.capacityTonnes < range.min || c.capacityTonnes > range.max) return false;
      }
      if (needle) {
        const hay = `${craneName(c)} ${c.model} ${c.reference ?? ""}`.toLowerCase().replace(/[\s-]/g, "");
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
    const by = {
      newest: () => 0,
      "capacity-desc": (a: CraneCardT, b: CraneCardT) => (b.capacityTonnes ?? -1) - (a.capacityTonnes ?? -1),
      "capacity-asc": (a: CraneCardT, b: CraneCardT) => (a.capacityTonnes ?? Infinity) - (b.capacityTonnes ?? Infinity),
      "year-desc": (a: CraneCardT, b: CraneCardT) => (b.year ?? 0) - (a.year ?? 0),
    }[sort] ?? (() => 0);
    return [...list].sort(by);
  }, [stock, brand, type, status, yearFrom, capacity, q, sort]);

  function update(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    if (key === "sort" && value === "newest") next.delete("sort");
    const qs = next.toString();
    startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  }

  function clear() {
    startTransition(() => router.replace(pathname, { scroll: false }));
  }

  const activeCount = [lockedBrand ? "" : brand, type, capacity, yearFrom, status, q].filter(Boolean).length;
  const select = "w-full rounded-md border border-steel-200 bg-white px-3 py-2.5 text-sm focus:border-ink focus:outline-none";

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      <aside aria-label="Filter cranes" className="lg:sticky lg:top-28 lg:self-start">
        <button
          type="button"
          onClick={() => setFiltersOpen((o) => !o)}
          aria-expanded={filtersOpen}
          aria-controls="crane-filters"
          className="flex w-full items-center justify-between rounded-lg border border-steel-200 bg-steel-50 px-4 py-3 text-sm font-semibold lg:hidden"
        >
          <span>Filter cranes{activeCount > 0 ? ` (${activeCount})` : ""}</span>
          <span aria-hidden className="text-lg leading-none">{filtersOpen ? "−" : "+"}</span>
        </button>
        <div id="crane-filters" className={`mt-3 rounded-lg border border-steel-100 bg-steel-50 p-5 lg:mt-0 lg:block ${filtersOpen ? "block" : "hidden"}`}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">Filter</h2>
            {activeCount > 0 && (
              <button type="button" onClick={clear} className="text-sm font-medium text-brand-dark hover:underline">
                Clear all
              </button>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <label className="block sm:col-span-2 lg:col-span-1">
              <span className="mb-1 block text-xs font-semibold text-steel-700">Search model</span>
              <input
                type="search"
                defaultValue={q}
                placeholder='e.g. "KR-22H"'
                className={select}
                onChange={(e) => update("q", e.target.value)}
              />
            </label>
            {!lockedBrand && (
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-steel-700">Brand</span>
                <select className={select} value={brand} onChange={(e) => update("brand", e.target.value)}>
                  <option value="">All brands</option>
                  {brands.map((b) => <option key={b.value} value={b.value}>{b.title}</option>)}
                </select>
              </label>
            )}
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-steel-700">Type</span>
              <select className={select} value={type} onChange={(e) => update("type", e.target.value)}>
                <option value="">All types</option>
                {craneTypes.map((t) => <option key={t.value} value={t.value}>{t.title}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-steel-700">Capacity</span>
              <select className={select} value={capacity} onChange={(e) => update("capacity", e.target.value)}>
                <option value="">Any capacity</option>
                {capacityRanges.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-steel-700">Year</span>
              <select className={select} value={yearFrom} onChange={(e) => update("year", e.target.value)}>
                <option value="">Any year</option>
                {years.map((y) => <option key={y} value={y}>{y} or newer</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-steel-700">Status</span>
              <select className={select} value={status} onChange={(e) => update("status", e.target.value)}>
                <option value="">All in stock</option>
                {liveStatuses.map((s) => <option key={s.value} value={s.value}>{s.title}</option>)}
              </select>
            </label>
          </div>
        </div>
      </aside>

      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-steel-700" aria-live="polite">
            {stock.length === 0 ? "" : results.length === 1 ? "1 crane" : `${results.length} cranes`}
            {pending && <span className="ml-2 text-steel-500">Updating…</span>}
          </p>
          <label className="flex items-center gap-2 text-sm">
            <span className="text-steel-700">Sort</span>
            <select className="rounded-md border border-steel-200 bg-white px-3 py-2 text-sm" value={sort} onChange={(e) => update("sort", e.target.value)}>
              {sorts.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </label>
        </div>

        {stock.length === 0 ? (
          <EmptyStock />
        ) : results.length === 0 ? (
          <EmptyStock
            title="No cranes match these filters"
            message="Try removing a filter, or tell us what you need. We import on order from Japan."
          />
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((c, i) => (
              <li key={c._id}>
                <CraneCard crane={c} priority={i < 3} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
