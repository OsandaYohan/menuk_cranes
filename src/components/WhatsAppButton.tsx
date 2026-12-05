import { whatsappLink } from "@/lib/crane";
import type { CraneCard } from "@/lib/types";
import { WhatsAppIcon } from "./icons";

type Props = {
  crane?: Pick<CraneCard, "brand" | "model" | "year" | "reference">;
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function WhatsAppButton({ crane, label = "Enquire on WhatsApp", size = "md", className = "" }: Props) {
  const sizes = { sm: "px-3 py-2 text-sm", md: "px-4 py-2.5 text-sm", lg: "px-6 py-3.5 text-base" };
  return (
    <a
      href={whatsappLink(crane)}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp_click"
      className={`inline-flex items-center justify-center gap-2 rounded-md bg-whatsapp-dark font-semibold text-white transition hover:bg-[#0f7a41] ${sizes[size]} ${className}`}
    >
      <WhatsAppIcon className="h-5 w-5" />
      {label}
    </a>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp_click"
      aria-label="Chat with Menuk Cranes on WhatsApp"
      className="fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/20 transition hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
