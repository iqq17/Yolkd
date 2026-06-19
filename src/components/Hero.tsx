"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { StarIcon } from "./icons";
import { PRODUCT } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-cream pt-28 sm:pt-32"
    >
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-gold/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-2 lg:gap-8 lg:pb-24">
        <div className="relative z-10 max-w-xl">
          <p className="animate-fade-up text-xs font-600 uppercase tracking-[0.3em] text-gold">
            The Egg Atelier
          </p>
          <h1 className="animate-fade-up delay-100 mt-5 text-5xl font-700 leading-[1.05] tracking-tight text-charcoal sm:text-6xl lg:text-7xl">
            Perfect Eggs.
            <br />
            <span className="text-gold">Every Time.</span>
          </h1>
          <p className="animate-fade-up delay-200 mt-6 max-w-md text-lg leading-relaxed text-charcoal/65">
            Meet the OVO One — the precision cooker that reads the water, not the
            clock. Soft, jammy, or hard, your eggs land exactly right. No timers,
            no guesswork.
          </p>

          <div className="animate-fade-up delay-300 mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#product"
              className="group inline-flex items-center gap-2 rounded-full bg-charcoal px-8 py-4 text-sm font-600 text-cream shadow-soft transition-transform hover:scale-[1.03]"
            >
              Shop Now
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 px-7 py-4 text-sm font-600 text-charcoal transition-colors hover:border-charcoal/40"
            >
              How it works
            </a>
          </div>

          <div className="animate-fade-up delay-400 mt-9 flex items-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <p className="text-sm text-charcoal/60">
              <span className="font-700 text-charcoal">{PRODUCT.rating}</span> from{" "}
              {PRODUCT.reviewCount.toLocaleString()}+ home cooks
            </p>
          </div>
        </div>

        <div className="animate-scale-in delay-200 relative">
          <div className="animate-float relative mx-auto aspect-square w-full max-w-lg">
            <Image
              src={PRODUCT.gallery[0]}
              alt="OVO One precision egg cooker"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* marquee trust strip */}
      <div className="border-y border-charcoal/10 bg-charcoal text-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-2 px-5 py-3.5 text-xs font-500 uppercase tracking-[0.2em] sm:px-8">
          <span>Free Shipping</span>
          <span className="text-gold">·</span>
          <span>30-Day Returns</span>
          <span className="text-gold">·</span>
          <span>2-Year Warranty</span>
          <span className="text-gold">·</span>
          <span>Loved by 2,400+ Kitchens</span>
        </div>
      </div>
    </section>
  );
}
