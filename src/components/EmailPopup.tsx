"use client";

import { useEffect, useState } from "react";
import { X, Check } from "lucide-react";

const DISMISS_KEY = "yolkd-popup-dismissed";

export default function EmailPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">(
    "idle"
  );

  useEffect(() => {
    if (localStorage.getItem(DISMISS_KEY)) return;
    const timer = setTimeout(() => setVisible(true), 6000);
    const onScroll = () => {
      if (window.scrollY > window.innerHeight * 1.5) {
        setVisible(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function dismiss() {
    setVisible(false);
    localStorage.setItem(DISMISS_KEY, "1");
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    try {
      await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "popup" }),
      });
      setStatus("done");
      localStorage.setItem(DISMISS_KEY, "1");
      setTimeout(() => setVisible(false), 2600);
    } catch {
      setStatus("error");
    }
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      <div
        onClick={dismiss}
        className="absolute inset-0 bg-charcoal/45 backdrop-blur-sm"
        aria-hidden
      />
      <div className="animate-scale-in relative grid w-full max-w-2xl overflow-hidden rounded-3xl bg-cream shadow-2xl sm:grid-cols-2">
        <button
          onClick={dismiss}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-cream/80 text-charcoal transition-colors hover:bg-charcoal hover:text-cream"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        <div className="relative hidden items-center justify-center bg-charcoal sm:flex">
          <div className="text-center">
            <p className="text-7xl font-700 text-gold">10%</p>
            <p className="mt-1 text-sm uppercase tracking-[0.3em] text-cream/70">
              Off your first Yolkd
            </p>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          {status === "done" ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Check size={28} />
              </div>
              <h3 className="mt-4 text-2xl font-700">You&apos;re in!</h3>
              <p className="mt-2 text-charcoal/60">
                Use code{" "}
                <span className="font-700 text-charcoal">WELCOME10</span> at
                checkout for 10% off.
              </p>
            </div>
          ) : (
            <>
              <p className="text-xs font-600 uppercase tracking-[0.3em] text-gold sm:hidden">
                10% Off
              </p>
              <h3 className="mt-1 text-2xl font-700 leading-tight sm:mt-0">
                Better eggs, on the house
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/60">
                Join the Yolkd list for 10% off your first order, recipes, and
                early access to new finishes.
              </p>
              <form onSubmit={submit} className="mt-6">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  placeholder="you@email.com"
                  className={`w-full rounded-full border bg-white px-5 py-3 text-sm outline-none transition-colors ${
                    status === "error" ? "border-red-400" : "border-charcoal/15"
                  } focus:border-gold`}
                />
                {status === "error" && (
                  <p className="mt-2 text-xs text-red-500">
                    Please enter a valid email address.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-3 w-full rounded-full bg-charcoal py-3.5 text-sm font-600 text-cream transition-transform hover:scale-[1.01] disabled:opacity-60"
                >
                  {status === "loading" ? "Sending…" : "Claim 10% Off"}
                </button>
              </form>
              <button
                onClick={dismiss}
                className="mt-3 w-full text-center text-xs text-charcoal/40 hover:text-charcoal/70"
              >
                No thanks, I&apos;ll pay full price
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
