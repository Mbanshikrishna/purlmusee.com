import Link from "next/link";
import { Instagram, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/brand/brand-logo";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-[#49323c] py-14 text-white/75">
      <div className="shell grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <BrandLogo
            iconSize={76}
            stacked
            showTagline
            className="text-white"
          />
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/65">
            Every piece is designed to feel soft, thoughtful, and gift-worthy
            from the first glance.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-white">Explore</h3>
          <div className="grid gap-2 text-sm">
            <Link href="/shop">Shop all</Link>
            <Link href="/custom-order">Create a custom order</Link>
            <Link href="/dashboard">My account</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-white">Help</h3>
          <div className="grid gap-2 text-sm">
            <Link href="#">Shipping policy</Link>
            <Link href="#">Privacy policy</Link>
            <Link href="#">Contact us</Link>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold text-white">
            Stay connected
          </h3>
          <div className="flex gap-4">
            <Instagram />
            <MessageCircle />
          </div>
          <p className="mt-4 text-sm">
            hello@purlmusee.com
            <br />
            +91 98765 43210
          </p>
        </div>
      </div>

      <div className="shell mt-12 border-t border-white/10 pt-6 text-xs">
        2026 Purl Musee. Made with love, one stitch at a time.
      </div>
    </footer>
  );
}
