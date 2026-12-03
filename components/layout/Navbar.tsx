"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { brand, navLinks } from "@/lib/brand";
import { useCart } from "@/context/CartContext";
import { useUI } from "@/context/UIContext";
import { useScrolled } from "@/lib/hooks";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const scrolled = useScrolled(16);
  const { count } = useCart();
  const { menuOpen, setMenuOpen, setCartOpen, setSearchOpen } = useUI();
  const overHero = pathname === "/" && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        overHero ? "bg-transparent" : "bg-ink/92 border-b border-line backdrop-blur-md",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-flame focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[4.5rem] max-w-[1600px] items-center justify-between px-5 md:px-8">
        <Link href="/" className="leading-none" onClick={() => setMenuOpen(false)}>
          <span className="font-display text-[1.35rem] tracking-[-0.06em] text-paper">
            {brand.wordmark}
          </span>
          <span className="ml-2 text-[10px] uppercase tracking-[0.32em] text-mist">
            {brand.wordmarkSecondary}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative text-[11px] uppercase tracking-[0.24em] transition-colors",
                  active ? "text-flame" : "text-paper/80 hover:text-paper",
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute -bottom-2 left-0 h-px bg-flame transition-all duration-300",
                    active ? "w-full" : "w-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Search products"
            onClick={() => {
              setSearchOpen(true);
              setMenuOpen(false);
            }}
            className="grid size-10 place-items-center text-paper/80 hover:text-paper"
          >
            <Search className="size-[18px]" />
          </button>
          <button
            type="button"
            aria-label="Open shopping bag"
            onClick={() => {
              setCartOpen(true);
              setMenuOpen(false);
            }}
            className="relative grid size-10 place-items-center text-paper/80 hover:text-paper"
          >
            <ShoppingBag className="size-[18px]" />
            {count > 0 && (
              <span className="absolute right-1 top-1 grid size-4 place-items-center bg-flame text-[9px] font-medium text-ink">
                {count}
              </span>
            )}
          </button>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid size-10 place-items-center text-paper lg:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
