import { videoEmbedUrl } from "@/lib/video";
import { PlayIcon } from "./icons";

/** 16:9 video frame. Shows a placeholder until a video link is added. */
export function VideoSlot({ url, title, className = "" }: { url?: string | null; title: string; className?: string }) {
  const src = videoEmbedUrl(url);
  if (src) {
    return (
      <div className={`relative aspect-video overflow-hidden rounded-lg bg-ink ${className}`}>
        <iframe src={src} title={title} loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" className="absolute inset-0 h-full w-full" />
      </div>
    );
  }
  return (
    <div className={`placeholder-surface relative flex aspect-video items-center justify-center rounded-lg ${className}`} role="img" aria-label={`${title} (video coming soon)`}>
      <div className="flex flex-col items-center gap-1.5 text-steel-500">
        <PlayIcon className="h-10 w-10" />
        <span className="text-sm font-medium text-steel-700">Video</span>
        <span className="text-[11px]">16:9 · YouTube or Facebook link</span>
      </div>
    </div>
  );
}
