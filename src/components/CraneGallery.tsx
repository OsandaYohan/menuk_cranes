"use client";

import { useState } from "react";
import type { SanityImage } from "@/lib/types";
import { ImageSlot } from "./ImageSlot";

type Img = SanityImage & { _key?: string };

/** Main 4:3 photo with thumbnails. Shows placeholder slots until photos are uploaded. */
export function CraneGallery({ images, name, fallback }: { images: Img[]; name: string; fallback?: string }) {
  const [active, setActive] = useState(0);
  const hasPhotos = images.length > 0;
  const thumbs: (Img | null)[] = hasPhotos ? images : Array.from({ length: 6 }, () => null);
  const current = hasPhotos ? images[active] : null;

  return (
    <div>
      <ImageSlot ratio="4/3" image={current ?? fallback} alt={current?.alt || name} label="Crane main photo" priority className="rounded-lg" sizes="(min-width: 1024px) 60vw, 100vw" />
      <ul className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
        {thumbs.map((img, i) => (
          <li key={img?._key ?? i}>
            <button
              type="button"
              onClick={() => hasPhotos && setActive(i)}
              disabled={!hasPhotos}
              aria-label={hasPhotos ? `Show photo ${i + 1}` : "Gallery photo coming soon"}
              aria-current={hasPhotos && i === active}
              className={`block w-full overflow-hidden rounded-md ring-2 transition ${hasPhotos && i === active ? "ring-brand" : "ring-transparent hover:ring-steel-300"}`}
            >
              <ImageSlot ratio="4/3" image={img} alt={img?.alt || `${name} photo ${i + 1}`} sizes="120px" compact />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
