"use client";

import Link from "next/link";
import { brand, navLinks } from "@/lib/brand";
import { waLink, generalMessage } from "@/lib/whatsapp";
import { useUI } from "@/context/UIContext";

export function MobileNav() {
  const { menuOpen, setMenuOpen } = useUI();
  if (!menuOpen) return null;

  return (
    <div className="animate-fade-in fixed inset-0 z-40 bg-ink pt-24 lg:hidden">
      <nav className="flex h-full flex-col justify-between px-6 pb-10">
        <div className="space-y-2">
          {navLinks.map((link) => (
            <div key={link.href} className="animate-rise">
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-display block text-5xl tracking-[-0.05em]"
              >
                {link.label}
              </Link>
            </div>
          ))}
        </div>
        <div className="space-y-4 text-sm text-mist">
          <p>{brand.address.line}</p>
          <a href={`tel:${brand.phoneTel}`} className="block text-paper">
            {brand.phoneDisplay}
          </a>
          <a
            href={waLink(generalMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex text-[11px] uppercase tracking-[0.22em] text-flame"
          >
            Chat on WhatsApp
          </a>
        </div>
      </nav>
    </div>
  );
}
