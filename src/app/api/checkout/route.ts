import { NextResponse } from "next/server";
import Stripe from "stripe";
import { PRODUCT } from "@/lib/data";

type IncomingItem = {
  variantId: string;
  variantName: string;
  price: number;
  quantity: number;
};

export async function POST(request: Request) {
  let body: { items?: IncomingItem[]; promoCode?: string | null };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const items = body.items ?? [];
  if (items.length === 0) {
    return NextResponse.json({ error: "Cart is empty." }, { status: 400 });
  }

  const origin =
    request.headers.get("origin") ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    "http://localhost:3000";

  const secretKey = process.env.STRIPE_SECRET_KEY;

  // Demo mode: no Stripe key configured — short-circuit to a confirmation page.
  if (!secretKey) {
    const qty = items.reduce((sum, i) => sum + i.quantity, 0);
    return NextResponse.json({
      url: `${origin}/checkout/success?demo=1&qty=${qty}`,
      demo: true,
    });
  }

  try {
    const stripe = new Stripe(secretKey);
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: items.map((item) => ({
        quantity: item.quantity,
        price_data: {
          currency: PRODUCT.currency,
          unit_amount: Math.round(item.price * 100),
          product_data: {
            name: `${PRODUCT.name} — ${item.variantName}`,
          },
        },
      })),
      ...(body.promoCode
        ? { discounts: [{ coupon: await getOrCreateCoupon(stripe) }] }
        : { allow_promotion_codes: true }),
      shipping_address_collection: { allowed_countries: ["US", "CA", "GB", "AU"] },
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?canceled=1`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error", err);
    return NextResponse.json(
      { error: "Could not start checkout. Please try again." },
      { status: 500 }
    );
  }
}

async function getOrCreateCoupon(stripe: Stripe): Promise<string> {
  const id = "WELCOME10";
  try {
    const existing = await stripe.coupons.retrieve(id);
    return existing.id;
  } catch {
    const coupon = await stripe.coupons.create({
      id,
      percent_off: 10,
      duration: "once",
      name: "Welcome 10% Off",
    });
    return coupon.id;
  }
}
