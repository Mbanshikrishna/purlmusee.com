"use client";

import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  href?: string;
  iconSize?: number;
  showTagline?: boolean;
  stacked?: boolean;
};

export function BrandLogo({
  className,
  href = "/",
  iconSize = 56,
  showTagline = false,
  stacked = false,
}: BrandLogoProps) {
  const content = (
    <span
      className={cn(
        "inline-flex items-center gap-3 text-rose",
        stacked && "flex-col items-start gap-4",
        className,
      )}
    >
      <Image
        src="/purlmusee-logo-mark.svg"
        alt="Purl Musee logo"
        width={iconSize}
        height={iconSize}
        className="shrink-0 rounded-full"
      />
      <span className="min-w-0">
        <span className="block font-display text-2xl font-semibold leading-none tracking-tight text-current sm:text-3xl">
          purlmusee
        </span>
        {showTagline ? (
          <span className="mt-2 block text-sm leading-6 text-inherit/80">
            Small-batch crochet treasures, made slowly and lovingly in India.
          </span>
        ) : null}
      </span>
    </span>
  );

  return (
    <Link href={href} aria-label="Purl Musee home">
      {content}
    </Link>
  );
}
