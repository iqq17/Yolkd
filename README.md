# Yolkd — Premium Egg Cooker Storefront

A complete, single-product ecommerce storefront for the **Yolkd One** precision egg
cooker. Built with Next.js 16 (App Router), TypeScript, and Tailwind CSS v4.

Premium minimalist kitchen aesthetic — warm white (`#FAFAF7`), deep charcoal
(`#1C1C1C`), soft gold (`#C9A84C`), DM Sans typography.

## Features

- **Hero** — cinematic banner, headline, CTA, load-in animation.
- **Product** — image gallery, finish/variant selector, quantity picker,
  Add to Cart + Buy Now, price, trust-badge row, description.
- **How It Works** — 3-step explainer (Fill → Set → Enjoy).
- **Features & Benefits** — icon grid of 6 selling points.
- **Social Proof** — reviews carousel + UGC photo row.
- **FAQ** — accordion.
- **Footer** — nav, payment icons, social, policy links.
- **Cart drawer** — slide-in, persistent (localStorage), promo codes.
- **Sticky header** — cart icon with live item count.
- **Email popup** — 10% off capture, Klaviyo-ready.
- **Stripe Checkout** — `/api/checkout` (demo mode without keys).
- Fully responsive, mobile-first. Self-contained SVG art (no external image deps).

## Getting started

```bash
npm install
cp .env.example .env.local   # optional: add Stripe / Klaviyo keys
npm run dev                  # http://localhost:3000
```

## Integrations

Both integrations are optional and degrade gracefully to demo mode.

- **Stripe** — set `STRIPE_SECRET_KEY`. The `WELCOME10` coupon (10% off) is
  created automatically on first use.
- **Klaviyo** — set `KLAVIYO_API_KEY` and `KLAVIYO_LIST_ID` to subscribe emails
  from the popup.

## Scripts

- `npm run dev` — dev server
- `npm run build` — production build
- `npm run lint` — eslint
