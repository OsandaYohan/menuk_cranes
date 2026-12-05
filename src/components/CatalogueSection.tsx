import { Suspense } from "react";
import { getAllCranes } from "@/lib/data";
import type { Brand } from "@/lib/options";
import { CraneCardSkeleton } from "./CraneCard";
import { CraneCatalogue } from "./CraneCatalogue";

/** Loads stock on the server, then filters in the browser (5 to 8 cranes, so this is instant). */
export async function Catalogue({ brand }: { brand?: Brand }) {
  const cranes = await getAllCranes();
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <CraneCatalogue cranes={cranes} lockedBrand={brand} />
    </Suspense>
  );
}

export function CatalogueSkeleton() {
  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      <div className="h-80 rounded-lg bg-steel-50" />
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => <CraneCardSkeleton key={i} />)}
      </div>
    </div>
  );
}
