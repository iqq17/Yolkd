"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, Minus, Plus, ShoppingBag, ShieldCheck, Loader2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { TRUST_BADGES } from "@/lib/data";

function money(n: number) {
  return `$${n.toFixed(2)}`;
}

export default function CartDrawer() {
  const {
    items,
    isOpen,
    close,
    subtotal,
    discount,
    updateQuantity,
    removeItem,
    promoCode,
    applyPromo,
    count,
  } = useCart();
  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  async function checkout() {
    if (items.length === 0) return;
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, promoCode }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error ?? "Checkout is unavailable right now.");
      }
    } catch {
      alert("Something went wrong starting checkout.");
    } finally {
      setLoading(false);
    }
  }

  const total = Math.max(subtotal - discount, 0);

  return (
    <>
      <div
        onClick={close}
        className={`fixed inset-0 z-[60] bg-charcoal/40 backdrop-blur-[2px] transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden
      />
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-cream shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between border-b border-charcoal/10 px-6 py-5">
          <h2 className="flex items-center gap-2 text-lg font-700">
            Your Cart
            <span className="text-sm font-400 text-charcoal/50">
              ({count})
            </span>
          </h2>
          <button
            onClick={close}
            className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-charcoal/5"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-charcoal/5">
              <ShoppingBag size={26} className="text-charcoal/40" />
            </div>
            <p className="text-charcoal/60">Your cart is empty.</p>
            <button
              onClick={close}
              className="rounded-full bg-charcoal px-6 py-2.5 text-sm font-600 text-cream transition-transform hover:scale-[1.02]"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <ul className="flex flex-col gap-5">
                {items.map((item) => (
                  <li key={item.variantId} className="flex gap-4">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white">
                      <Image
                        src={item.image}
                        alt={item.variantName}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-2">
                        <div>
                          <p className="font-600 leading-tight">Yolkd Cooker</p>
                          <p className="text-sm text-charcoal/55">
                            {item.variantName}
                          </p>
                        </div>
                        <p className="font-600">{money(item.price)}</p>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center rounded-full border border-charcoal/15">
                          <button
                            onClick={() =>
                              updateQuantity(item.variantId, item.quantity - 1)
                            }
                            className="flex h-8 w-8 items-center justify-center text-charcoal/70 hover:text-charcoal"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-7 text-center text-sm font-600">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.variantId, item.quantity + 1)
                            }
                            className="flex h-8 w-8 items-center justify-center text-charcoal/70 hover:text-charcoal"
                            aria-label="Increase quantity"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.variantId)}
                          className="text-xs text-charcoal/45 underline-offset-2 hover:text-charcoal hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-charcoal/10 px-6 py-5">
              {!promoCode ? (
                <div className="mb-4 flex gap-2">
                  <input
                    value={promoInput}
                    onChange={(e) => {
                      setPromoInput(e.target.value);
                      setPromoError(false);
                    }}
                    placeholder="Discount code"
                    className={`flex-1 rounded-full border bg-white px-4 py-2 text-sm outline-none transition-colors ${
                      promoError ? "border-red-400" : "border-charcoal/15"
                    } focus:border-gold`}
                  />
                  <button
                    onClick={() => {
                      if (!applyPromo(promoInput)) setPromoError(true);
                    }}
                    className="rounded-full bg-charcoal/5 px-4 py-2 text-sm font-600 transition-colors hover:bg-charcoal/10"
                  >
                    Apply
                  </button>
                </div>
              ) : (
                <div className="mb-4 flex items-center justify-between rounded-full bg-gold/15 px-4 py-2 text-sm">
                  <span className="font-600 text-charcoal">
                    {promoCode} applied
                  </span>
                  <span className="text-charcoal/60">10% off</span>
                </div>
              )}

              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-charcoal/65">
                  <span>Subtotal</span>
                  <span>{money(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-gold">
                    <span>Discount</span>
                    <span>-{money(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-charcoal/65">
                  <span>Shipping</span>
                  <span className="text-charcoal">Free</span>
                </div>
                <div className="flex justify-between pt-2 text-base font-700">
                  <span>Total</span>
                  <span>{money(total)}</span>
                </div>
              </div>

              <button
                onClick={checkout}
                disabled={loading}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-charcoal py-3.5 text-sm font-600 text-cream transition-transform hover:scale-[1.01] disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  "Checkout"
                )}
              </button>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-charcoal/45">
                <ShieldCheck size={14} /> {TRUST_BADGES[2].label} ·{" "}
                {TRUST_BADGES[0].label}
              </p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
