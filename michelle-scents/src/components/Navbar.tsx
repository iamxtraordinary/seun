"use client";

import Link from "next/link";
import { Search, Menu, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="sticky top-0 z-50 w-full bg-[var(--color-beige-mid)] border-b border-[var(--color-beige-dark)] px-4 py-4 md:px-8">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Left: Search */}
        <div className="flex items-center gap-2 flex-1">
          <Search className="w-5 h-5 text-gray-500" />
          <span className="hidden md:inline text-xs font-semibold tracking-wider text-gray-500">
            SEARCH PRODUCTS
          </span>
        </div>

        {/* Center: Logo */}
        <div className="flex-1 flex justify-center">
          <Link
            href="/"
            className="font-lemon-milk text-2xl md:text-3xl font-bold tracking-widest text-black"
          >
            SEUN
          </Link>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center justify-end gap-4 flex-1">
          <Menu className="w-6 h-6 cursor-pointer hover:opacity-70 transition-opacity" />
          <Link href="/cart" className="relative cursor-pointer hover:opacity-70 transition-opacity">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
