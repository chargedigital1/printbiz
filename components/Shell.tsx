"use client";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import React from "react";

export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
        <div className="container h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-black text-white">PB</span>
            PrintBiz
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="/#services" className="hover:text-black/70">Leistungen</a>
            <a href="/#pricing" className="hover:text-black/70">Preise</a>
            <a href="/#process" className="hover:text-black/70">Ablauf</a>
            <Link href="/shop" className="hover:text-black/70">Shop</Link>
            <a href="/#contact" className="hover:text-black/70">Kontakt</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="#contact" className="hidden md:inline-flex items-center gap-2 rounded-xl px-3 py-2 bg-black text-white text-sm hover:opacity-90">
              <MessageSquare size={16}/> Anfrage
            </a>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t py-8 text-sm">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-neutral-500">© {new Date().getFullYear()} PrintBiz. Alle Rechte vorbehalten.</div>
          <div className="flex items-center gap-4 text-neutral-500">
            <a href="/imprint" className="hover:underline">Impressum</a>
            <a href="/privacy" className="hover:underline">Datenschutz</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
