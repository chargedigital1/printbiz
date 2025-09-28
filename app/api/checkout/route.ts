// app/api/checkout/route.ts
import Stripe from "stripe";
import { NextRequest, NextResponse } from "next/server";

// Wichtig: KEINE apiVersion übergeben -> vermeidet Type-Fehler bei Stripe-Typen
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

export async function POST(req: NextRequest) {
  try {
    const { items } = (await req.json()) as {
      items: { name: string; price: number; qty: number }[];
    };

    const line_items = items.map((i) => ({
      price_data: {
        currency: "eur",
        product_data: { name: i.name },
        unit_amount: Math.round(i.price * 100), // € -> Cent
      },
      quantity: i.qty,
    }));

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items,
      success_url: `${req.nextUrl.origin}/cart?status=success`,
      cancel_url: `${req.nextUrl.origin}/cart?status=cancel`,
    });

    return NextResponse.json({ url: session.url }, { status: 200 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message ?? "checkout_failed" }, { status: 500 });
  }
}
