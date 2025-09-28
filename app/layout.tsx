import "./globals.css";
import React from "react";
import { CartProvider } from "@/context/CartContext";

export const metadata = {
  title: "PrintBiz – Custom Apparel & Print",
  description: "Merch & apparel with your logo. Express from 24h."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
