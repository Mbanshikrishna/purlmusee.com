"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { BrandLogo } from "@/components/brand/brand-logo";

export function Hero() {
  return (
    <section className="shell py-7 sm:py-10">
      <div className="relative min-h-[650px] overflow-hidden rounded-[2.5rem] bg-[#f4d5d7]">
        <Image
          priority
          fill
          src="https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=1800&q=90"
          alt="Handmade crochet flowers"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#fff8f5]/95 via-[#fff8f5]/60 to-transparent" />

        <div className="absolute left-5 top-5 z-10 hidden rounded-[2rem] bg-white/78 px-4 py-3 shadow-lg backdrop-blur sm:block">
          <BrandLogo iconSize={58} className="pr-2" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative flex min-h-[650px] max-w-2xl flex-col justify-center px-7 py-14 sm:px-14"
        >
          <p className="eyebrow mb-5">Made for your moments</p>
          <h1 className="font-display text-5xl font-semibold leading-[1.06] sm:text-6xl lg:text-7xl">
            Handmade Crochet Creations,{" "}
            <i className="text-rose">Crafted with Love</i>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-ink/70">
            Custom flowers, bouquets, wearable art, and accessories made
            specially for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/shop" className="button-primary">
              Shop now <ArrowRight size={16} />
            </Link>
            <Link href="/custom-order" className="button-secondary">
              Create custom order
            </Link>
          </div>
        </motion.div>

        <div className="absolute bottom-5 right-5 rounded-full bg-white/85 px-4 py-2 text-xs font-medium backdrop-blur">
          Handmade in India
        </div>
      </div>
    </section>
  );
}
