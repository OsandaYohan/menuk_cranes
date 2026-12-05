"use client";

type DataLayerEvent = { event: string; [key: string]: unknown };

/** Push a conversion event to Google Tag Manager. Set up triggers on these event names in GTM. */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: DataLayerEvent[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}
