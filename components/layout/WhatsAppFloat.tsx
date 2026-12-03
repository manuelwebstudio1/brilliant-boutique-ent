"use client";

import { MessageCircle } from "lucide-react";
import { generalMessage, waLink } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return (
    <a
      href={waLink(generalMessage())}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Brilliant Boutique Enterprise on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center bg-[#25D366] text-ink shadow-[0_12px_40px_rgba(0,0,0,0.35)] transition-transform hover:scale-105 md:bottom-8 md:right-8"
    >
      <span className="pulse-ring absolute inset-0 rounded-none bg-[#25D366]" />
      <MessageCircle className="relative size-6" />
    </a>
  );
}
