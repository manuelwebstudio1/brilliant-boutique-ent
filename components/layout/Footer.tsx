import Link from "next/link";
import { brand, navLinks } from "@/lib/brand";
import { categories } from "@/lib/products";
import { generalMessage, waLink } from "@/lib/whatsapp";

export function Footer() {
  const socials = [
    { label: "Instagram", href: brand.socials.instagram },
    { label: "TikTok", href: brand.socials.tiktok },
    { label: "Facebook", href: brand.socials.facebook },
  ];

  return (
    <footer className="border-t border-line bg-ink text-paper">
      <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-8 md:py-24">
        <p className="font-display text-[12vw] leading-[0.85] tracking-[-0.07em] md:text-[7.5vw]">
          BRILLIANT
        </p>
        <div className="mt-10 grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="max-w-xs text-sm leading-relaxed text-mist">
              Premium streetwear, sneakers and accessories on Nsuta Road, Tarkwa. Style that
              speaks before you do.
            </p>
            <a
              href={waLink(generalMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex text-[11px] uppercase tracking-[0.22em] text-flame"
            >
              WhatsApp the boutique
            </a>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-silver">Navigate</p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-paper/80 hover:text-flame">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-silver">Collections</p>
            <ul className="mt-4 space-y-2">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/collections/${category.slug}`}
                    className="text-sm text-paper/80 hover:text-flame"
                  >
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-silver">Visit</p>
            <p className="mt-4 text-sm leading-relaxed text-mist">{brand.address.line}</p>
            <a href={`tel:${brand.phoneTel}`} className="mt-3 block text-sm text-paper">
              {brand.phoneDisplay}
            </a>
            <div className="mt-6 space-y-2">
              {socials.map((social) =>
                social.href ? (
                  <a
                    key={social.label}
                    href={social.href}
                    className="block text-sm text-paper/80 hover:text-flame"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.label}
                  </a>
                ) : (
                  <p key={social.label} className="text-sm text-silver">
                    {social.label} — add your link
                  </p>
                ),
              )}
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 text-xs text-silver md:flex-row md:justify-between">
          <p>© 2026 Brilliant Boutique Enterprise. All Rights Reserved.</p>
          <p>Nsuta Road, Tarkwa · Western Region, Ghana</p>
        </div>
      </div>
    </footer>
  );
}
