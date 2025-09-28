"use client";

import Shell from "@/components/Shell";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

async function startCheckout(items: { name: string; price: number; qty: number }[]) {
  try {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    });

    const data = await res.json();

    if (data?.url) {
      window.location.href = data.url; // Stripe Checkout öffnen
    } else {
      alert("Checkout fehlgeschlagen");
    }
  } catch (err) {
    console.error(err);
    alert("Fehler beim Checkout");
  }
}

export default function CartPage() {
  const { items, remove, clear, subtotal } = useCart();

  return (
    <Shell>
      <section className="py-10">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl md:text-3xl font-bold">Warenkorb</h1>
            <Link href="/shop" className="btn btn-outline">
              Weiter shoppen
            </Link>
          </div>

          {items.length === 0 ? (
            <div className="card p-6">Dein Warenkorb ist leer.</div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 card p-5">
                {items.map((i) => (
                  <div
                    key={i.id}
                    className="flex items-center justify-between border-b py-3 last:border-b-0"
                  >
                    <div className="font-medium">
                      {i.name} × {i.qty}
                    </div>
                    <div className="flex items-center gap-4">
                      <div>{(i.price * i.qty).toFixed(2)} €</div>
                      <button className="btn btn-outline" onClick={() => remove(i.id)}>
                        Entfernen
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="card p-5 h-fit">
                <div className="flex items-center justify-between">
                  <div>Zwischensumme</div>
                  <div className="font-semibold">{subtotal.toFixed(2)} €</div>
                </div>
                <div className="text-sm text-neutral-500 mt-1">
                  Versand & Steuern im Checkout
                </div>

                {/* Stripe Checkout Button */}
                <button
                  className="btn-primary w-full mt-4"
                  onClick={() => startCheckout(items)}
                >
                  Zur Kasse
                </button>

                <button className="btn btn-outline w-full mt-2" onClick={clear}>
                  Warenkorb leeren
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </Shell>
  );
}
