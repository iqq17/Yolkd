"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus, Truck, RotateCcw, Lock, Check, Loader2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PRODUCT, VARIANTS, TRUST_BADGES } from "@/lib/data";
import { StarIcon } from "./icons";

const BADGE_ICONS = [Truck, RotateCcw, Lock];

export default function ProductSection() {
  const { addItem, open } = useCart();
  const [variant, setVariant] = useState(VARIANTS[0]);
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const [buying, setBuying] = useState(false);

  // first gallery image tracks selected variant
  const gallery = [variant.image, ...PRODUCT.gallery.slice(1)];

  function buildItem() {
    return {
      variantId: variant.id,
      variantName: variant.name,
      hex: variant.hex,
      image: variant.image,
      price: PRODUCT.price,
    };
  }

  function handleAdd() {
    addItem(buildItem(), qty);
    setAdded(true);
    open();
    setTimeout(() => setAdded(false), 1800);
  }

  async function handleBuyNow() {
    setBuying(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: [{ ...buildItem(), quantity: qty }],
        }),
      });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
      else {
        addItem(buildItem(), qty);
        open();
      }
    } catch {
      addItem(buildItem(), qty);
      open();
    } finally {
      setBuying(false);
    }
  }

  return (
    <section id="product" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-white shadow-card">
            <Image
              key={gallery[activeImage]}
              src={gallery[activeImage]}
              alt={`OVO One — ${variant.name}`}
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="animate-fade-in object-contain"
            />
            <span className="absolute left-5 top-5 rounded-full bg-charcoal px-3 py-1 text-xs font-600 text-cream">
              Save ${PRODUCT.compareAt - PRODUCT.price}
            </span>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-3">
            {gallery.map((img, i) => (
              <button
                key={img}
                onClick={() => setActiveImage(i)}
                className={`relative aspect-square overflow-hidden rounded-2xl bg-white transition-all ${
                  activeImage === i
                    ? "ring-2 ring-gold"
                    : "ring-1 ring-charcoal/10 hover:ring-charcoal/25"
                }`}
                aria-label={`View image ${i + 1}`}
              >
                <Image
                  src={img}
                  alt=""
                  fill
                  sizes="120px"
                  className="object-contain p-1"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Buy box */}
        <div className="max-w-lg">
          <p className="text-xs font-600 uppercase tracking-[0.3em] text-gold">
            {PRODUCT.subtitle}
          </p>
          <h2 className="mt-3 text-4xl font-700 tracking-tight sm:text-5xl">
            {PRODUCT.name}
          </h2>

          <div className="mt-3 flex items-center gap-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <span className="text-sm text-charcoal/55">
              {PRODUCT.rating} · {PRODUCT.reviewCount.toLocaleString()} reviews
            </span>
          </div>

          <div className="mt-5 flex items-end gap-3">
            <span className="text-3xl font-700">${PRODUCT.price}</span>
            <span className="pb-1 text-lg text-charcoal/40 line-through">
              ${PRODUCT.compareAt}
            </span>
            <span className="mb-1 rounded-full bg-gold/15 px-2.5 py-0.5 text-xs font-600 text-charcoal">
              Limited launch price
            </span>
          </div>

          <p className="mt-5 text-base leading-relaxed text-charcoal/70">
            {PRODUCT.description}
          </p>

          {/* Variant selector */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <span className="text-sm font-600">Finish</span>
              <span className="text-sm text-charcoal/55">{variant.name}</span>
            </div>
            <div className="mt-3 flex gap-3">
              {VARIANTS.map((v) => (
                <button
                  key={v.id}
                  onClick={() => {
                    setVariant(v);
                    setActiveImage(0);
                  }}
                  className={`flex h-11 w-11 items-center justify-center rounded-full transition-all ${
                    variant.id === v.id
                      ? "ring-2 ring-gold ring-offset-2 ring-offset-cream"
                      : "ring-1 ring-charcoal/15 hover:ring-charcoal/35"
                  }`}
                  style={{ backgroundColor: v.hex }}
                  aria-label={v.name}
                  aria-pressed={variant.id === v.id}
                />
              ))}
            </div>
          </div>

          {/* Quantity + actions */}
          <div className="mt-8 flex items-stretch gap-3">
            <div className="flex items-center rounded-full border border-charcoal/15">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-12 w-12 items-center justify-center text-charcoal/70 hover:text-charcoal"
                aria-label="Decrease quantity"
              >
                <Minus size={16} />
              </button>
              <span className="w-8 text-center font-600">{qty}</span>
              <button
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                className="flex h-12 w-12 items-center justify-center text-charcoal/70 hover:text-charcoal"
                aria-label="Increase quantity"
              >
                <Plus size={16} />
              </button>
            </div>
            <button
              onClick={handleAdd}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-charcoal py-3.5 text-sm font-600 text-charcoal transition-colors hover:bg-charcoal hover:text-cream"
            >
              {added ? (
                <>
                  <Check size={18} /> Added
                </>
              ) : (
                "Add to Cart"
              )}
            </button>
          </div>

          <button
            onClick={handleBuyNow}
            disabled={buying}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-gold py-4 text-sm font-700 text-charcoal shadow-soft transition-transform hover:scale-[1.01] disabled:opacity-60"
          >
            {buying ? <Loader2 size={18} className="animate-spin" /> : "Buy Now"}
          </button>

          {/* Trust badges */}
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-charcoal/10 pt-6">
            {TRUST_BADGES.map((badge, i) => {
              const Icon = BADGE_ICONS[i];
              return (
                <div key={badge.label} className="flex flex-col items-center gap-2 text-center">
                  <Icon size={22} strokeWidth={1.6} className="text-gold" />
                  <div>
                    <p className="text-xs font-600 leading-tight">{badge.label}</p>
                    <p className="text-[11px] text-charcoal/45">{badge.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
