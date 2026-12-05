import Image from "next/image";
import { urlFor } from "@/sanity/image";
import type { SanityImage } from "@/lib/types";
import { ImageIcon } from "./icons";

/** Aspect ratios from the plan's image spec table. */
const ratios = {
  "16/9": { className: "aspect-[16/9]", w: 2400, h: 1350, label: "16:9 · 2400 × 1350" },
  "3/1": { className: "aspect-[3/1]", w: 2400, h: 800, label: "3:1 · 2400 × 800" },
  "4/3": { className: "aspect-[4/3]", w: 1600, h: 1200, label: "4:3 · 1600 × 1200" },
  "3/2": { className: "aspect-[3/2]", w: 1800, h: 1200, label: "3:2 · 1800 × 1200" },
  "1/1": { className: "aspect-square", w: 800, h: 800, label: "1:1 · 800 × 800" },
  "4/5": { className: "aspect-[4/5]", w: 1600, h: 2000, label: "4:5 · 1600 × 2000" },
} as const;

export type Ratio = keyof typeof ratios;

type Props = {
  ratio: Ratio;
  /** A Sanity image, or a path under /public once phase 2 photos are added. */
  image?: SanityImage | string | null;
  alt: string;
  /** What belongs in this slot, shown on the placeholder, e.g. "Hero photo". */
  label?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Hide the label text on small placeholders such as cards. */
  compact?: boolean;
  /** Override the box ratio class, e.g. to crop the hero differently on mobile. */
  ratioClassName?: string;
};

export function ImageSlot({ ratio, image, alt, label, sizes = "100vw", priority, className = "", compact, ratioClassName }: Props) {
  const r = ratios[ratio];
  const box = `relative overflow-hidden ${ratioClassName ?? r.className} ${className}`;

  const src =
    typeof image === "string"
      ? image
      : image?.asset
        ? urlFor(image).width(r.w).height(r.h).url()
        : null;

  if (src) {
    return (
      <div className={box}>
        <Image
          src={src}
          alt={(typeof image === "object" && image?.alt) || alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`${box} placeholder-surface`} role="img" aria-label={`${alt} (photo coming soon)`}>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 p-3 text-center text-steel-500">
        <ImageIcon className={compact ? "h-6 w-6" : "h-8 w-8"} />
        {!compact && (
          <>
            {label && <span className="text-sm font-medium text-steel-700">{label}</span>}
            <span className="text-[11px] tracking-wide">{r.label}</span>
          </>
        )}
      </div>
    </div>
  );
}

/** Small label over a dark hero/header so the photo slot is visible while it is still a placeholder. */
export function SlotTag({ text }: { text: string }) {
  return (
    <span className="absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded bg-white/10 px-2 py-1 text-[11px] text-steel-200 backdrop-blur">
      <ImageIcon className="h-3.5 w-3.5" /> {text}
    </span>
  );
}
