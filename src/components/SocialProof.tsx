"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import { REVIEWS, PRODUCT } from "@/lib/data";
import { StarIcon } from "./icons";

const UGC = ["/ugc-1.svg", "/ugc-2.svg", "/ugc-3.svg", "/ugc-4.svg"];

export default function SocialProof() {
  const trackRef = useRef<HTMLDivElement>(null);

  function scroll(dir: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const amount = card ? card.offsetWidth + 20 : 360;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  }

  return (
    <section id="reviews" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="text-xs font-600 uppercase tracking-[0.3em] text-gold">
              Loved by Home Cooks
            </p>
            <h2 className="mt-4 max-w-xl text-4xl font-700 tracking-tight sm:text-5xl">
              {PRODUCT.reviewCount.toLocaleString()}+ kitchens, one happy
              breakfast
            </h2>
          </Reveal>
          <Reveal className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <span className="text-sm font-600">{PRODUCT.rating}/5</span>
            </div>
            <div className="hidden gap-2 sm:flex">
              <button
                onClick={() => scroll(-1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 transition-colors hover:bg-charcoal hover:text-cream"
                aria-label="Previous reviews"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => scroll(1)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal/15 transition-colors hover:bg-charcoal hover:text-cream"
                aria-label="Next reviews"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </Reveal>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
        >
          {REVIEWS.map((review) => (
            <article
              key={review.name}
              data-card
              className="flex w-[300px] shrink-0 snap-start flex-col rounded-3xl border border-charcoal/10 bg-white/70 p-7 sm:w-[360px]"
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} filled={i < review.rating} />
                ))}
              </div>
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-charcoal/80">
                &ldquo;{review.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-700 text-cream"
                  style={{ backgroundColor: review.avatar }}
                >
                  {review.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-600">{review.name}</p>
                  <p className="text-xs text-charcoal/50">{review.location}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* UGC row */}
        <Reveal className="mt-12">
          <p className="mb-4 text-sm font-600 text-charcoal/55">
            #Yolkdmornings — from the community
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {UGC.map((src, i) => (
              <div
                key={src}
                className="relative aspect-square overflow-hidden rounded-2xl bg-white transition-transform hover:scale-[1.02]"
              >
                <Image
                  src={src}
                  alt={`Customer photo ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 45vw, 22vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
