import { statusLabel } from "@/lib/crane";
import type { Status } from "@/lib/options";

const styles: Record<Status, string> = {
  available: "bg-emerald-600 text-white",
  reserved: "bg-amber-500 text-ink",
  arriving: "bg-sky-600 text-white",
  sold: "bg-steel-700 text-white",
};

export function StatusBadge({ status, className = "" }: { status: Status; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded px-2 py-1 text-[11px] font-bold tracking-wide uppercase ${styles[status] ?? styles.available} ${className}`}>
      {statusLabel(status)}
    </span>
  );
}
