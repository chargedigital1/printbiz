
'use client';
import Shell from '@/components/Shell';
import Link from 'next/link';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';

export default function ShopPage(){
  const { add } = useCart();
  return (
    <Shell>
      <section className="py-10">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl md:text-3xl font-bold">Shop</h1>
            <Link href="/cart" className="btn btn-outline">Warenkorb</Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {products.map(p => (
              <div key={p.id} className="card p-5">
                <div className="aspect-video rounded-xl bg-neutral-100 border mb-3 flex items-center justify-center text-neutral-400 text-sm">{p.name.split(' ')[0]}</div>
                <div className="font-semibold">{p.name}</div>
                <div className="text-neutral-600 text-sm mt-1">{p.price.toFixed(2)} €</div>
                <button className="btn-primary mt-3" onClick={()=> add({id:p.id, name:p.name, price:p.price})}>In den Warenkorb</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  )
}
