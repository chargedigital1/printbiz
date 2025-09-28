
'use client';
import Shell from '@/components/Shell';
import { Check, ChevronRight, Mail, MapPin, Clock, Phone } from 'lucide-react';

export default function HomePage(){
  return (
    <Shell>
      <section id="home" className="py-12 md:py-20 border-b">
        <div className="container grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">Exzellente Textilveredelung. Leidenschaft für Marken.</h1>
            <p className="text-neutral-600 mt-4 md:text-lg">T‑Shirts, Hoodies, Arbeitskleidung mit Logo. Flyer & Aufkleber. Express ab 24h – lokal, zuverlässig, transparent.</p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a href="#contact" className="btn-primary"><Mail size={18}/>Unverbindlich anfragen</a>
              <a href="/shop" className="btn-outline"><ChevronRight size={18}/>Zum Shop</a>
            </div>
            <div className="flex gap-6 mt-8 text-sm text-neutral-600">
              <div className="flex items-center gap-2"><Check className="text-green-600" size={18}/>Express 24h</div>
              <div className="flex items-center gap-2"><Check className="text-green-600" size={18}/>Keine Mindestmenge</div>
              <div className="flex items-center gap-2"><Check className="text-green-600" size={18}/>Lokale Produktion</div>
            </div>
          </div>
          <div className="aspect-video rounded-2xl bg-neutral-100 border flex items-center justify-center text-neutral-400 text-sm">Hero‑Bild / Slider</div>
        </div>
      </section>

      <section id="services" className="py-12 md:py-16 bg-neutral-50 border-y">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Leistungen</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              ['T‑Shirts & Hoodies','Flex/Flock, DTF/Transfer, Sublimation. Größen S–5XL.'],
              ['Arbeitskleidung & Brand','Brust & Rückenlogos, Namen, Nummern, CI‑konform.'],
              ['Flyer & Aufkleber','A6–A4, 135–300 g/m². Matte/glänzende Sticker, kleine Auflagen.']
            ].map(([title,desc],i)=> (
              <div key={i} className="card p-5 hover:shadow-sm transition">
                <h3 className="font-semibold text-lg">{title}</h3>
                <p className="text-sm text-neutral-600 mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-12 md:py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl md:text-3xl font-bold">Beispielpreise</h2>
            <div className="text-sm text-neutral-500">Richtwerte – final je Motiv/Fläche/Material. Staffelpreise ab 10/50 Stk.</div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              ['T‑Shirt einseitig (inkl. Druck)','ab 14 €'],
              ['Hoodie mit Brustlogo','ab 29 €'],
              ['Flyer A6 (100 Stk)','ab 19 €']
            ].map(([name, price], i)=> (
              <div key={i} className="card p-6 flex items-center justify-between">
                <div className="font-medium">{name}</div>
                <div className="text-lg font-extrabold">{price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="py-12 md:py-16 bg-neutral-50 border-y">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Ablauf</h2>
          <ol className="grid md:grid-cols-4 gap-6 list-decimal pl-6">
            {[
              ['Beratung','Kurze Bedarfsermittlung (Motiv, Stückzahl, Termin).'],
              ['Mockup & Preis','Digitale Freigabe mit Vorschau.'],
              ['Produktion','Plotten, Entgittern, Pressen – Qualitätscheck.'],
              ['Übergabe/Versand','Abholung vor Ort oder klimaneutraler Versand.']
            ].map(([title,desc],i)=> (
              <li key={i} className="card p-5">
                <h3 className="font-semibold">{i+1}. {title}</h3>
                <p className="text-sm text-neutral-600 mt-1">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="py-12 md:py-16">
        <div className="container grid md:grid-cols-3 gap-8">
          <div className="card p-5 space-y-3">
            <div className="flex items-start gap-3"><MapPin size={18}/><div>Beispielstraße 1, 12345 Berlin</div></div>
            <div className="flex items-start gap-3"><Clock size={18}/><div>Mo–Fr 9–18 Uhr, Sa nach Vereinbarung</div></div>
            <a href="mailto:info@deinefirma.de" className="flex items-center gap-3 hover:underline"><Mail size={18}/>info@deinefirma.de</a>
            <a href="tel:+4930123456" className="flex items-center gap-3 hover:underline"><Phone size={18}/>+49 30 123456</a>
          </div>
          <form className="md:col-span-2 card p-5 grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={e=> e.preventDefault()}>
            <div>
              <label className="text-sm text-neutral-600">Name</label>
              <input className="w-full mt-1 rounded-xl border px-3 py-2" placeholder="Jane Doe" />
            </div>
            <div>
              <label className="text-sm text-neutral-600">E‑Mail</label>
              <input type="email" className="w-full mt-1 rounded-xl border px-3 py-2" placeholder="you@example.com" />
            </div>
            <div className="md:col-span-2">
              <label className="text-sm text-neutral-600">Nachricht / Link zum Motiv</label>
              <textarea className="w-full mt-1 rounded-xl border px-3 py-2 min-h-[120px]" placeholder="Was soll gedruckt werden? Stückzahl, Größen..." />
            </div>
            <div className="md:col-span-2 flex items-center justify-between">
              <label className="text-xs text-neutral-500"><input type="checkbox" className="mr-2" />Ich akzeptiere die Verarbeitung meiner Daten (DSGVO).</label>
              <button className="btn-primary"><Mail size={16}/>Senden</button>
            </div>
          </form>
        </div>
      </section>
    </Shell>
  )
}
