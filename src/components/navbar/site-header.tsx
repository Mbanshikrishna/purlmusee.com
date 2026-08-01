"use client";

import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/custom-order", label: "Custom order" },
  { href: "/#our-story", label: "Our story" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/5 bg-blush/90 backdrop-blur-lg">
      <div className="shell flex min-h-[84px] items-center justify-between gap-4 py-3">
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>

        <BrandLogo iconSize={54} className="max-w-[220px] md:max-w-none" />

        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          {links.map((link) => (
            <Link
              className="transition hover:text-rose"
              key={link.href}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Search size={19} />
          <Link href="/wishlist" aria-label="Wishlist">
            <Heart size={19} />
          </Link>
          <Link href="/cart" className="relative" aria-label="Cart">
            <ShoppingBag size={19} />
            <span className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-rose text-[9px] text-white">
              2
            </span>
          </Link>
        </div>
      </div>

      {open ? (
        <nav className="shell flex flex-col gap-4 border-t border-ink/5 py-5 text-sm md:hidden">
          {links.map((link) => (
            <Link
              onClick={() => setOpen(false)}
              key={link.href}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
