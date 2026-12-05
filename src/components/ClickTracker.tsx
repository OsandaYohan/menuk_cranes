"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** Sends WhatsApp taps, phone taps and email clicks to Google Tag Manager as conversion events. */
export function ClickTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as HTMLElement | null)?.closest("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const page = window.location.pathname;
      if (href.startsWith("https://wa.me/")) track("whatsapp_click", { page });
      else if (href.startsWith("tel:")) track("phone_click", { page });
      else if (href.startsWith("mailto:")) track("email_click", { page });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
