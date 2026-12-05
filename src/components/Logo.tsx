import Link from "next/link";
import { CraneMark } from "./icons";

/** Text wordmark. Swap for the real logo file (SVG, or PNG at 1000 px wide) in phase 2. */
export function Logo({ light }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Menuk Cranes home">
      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand text-ink">
        <CraneMark className="h-7 w-7" />
      </span>
      <span className={`font-display text-xl leading-none font-extrabold tracking-tight uppercase ${light ? "text-white" : "text-ink"}`}>
        Menuk<span className="text-brand"> Cranes</span>
      </span>
    </Link>
  );
}
