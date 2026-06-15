"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../../context/CartContext";
import { Trash2 } from "lucide-react";

export default function CartPage() {
  const { items, updateQty, removeFromCart, cartTotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-[var(--color-beige-mid)]">
        <h2 className="font-lexend-exa text-2xl font-bold mb-6">YOUR CART IS EMPTY</h2>
        <Link href="/#collection" className="bg-pink text-black px-8 py-3 font-bold text-sm uppercase hover:brightness-95 transition-all">
          CONTINUE SHOPPING
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[var(--color-beige-mid)] min-h-screen py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="font-lexend-mega text-3xl font-bold mb-12 uppercase tracking-widest text-center">
          YOUR CART
        </h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="w-full lg:w-2/3 flex flex-col gap-6">
            {items.map((item) => (
              <div key={item.id} className="flex gap-6 items-center bg-white/50 p-4 border border-[var(--color-beige-dark)]">
                <div className="w-24 h-24 relative bg-[#E0D5C1] flex-shrink-0">
                  <Image src={`/${item.image}`} alt={item.name} fill className="object-cover mix-blend-multiply" />
                </div>
                
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <Link href={`/products/${item.id}`} className="font-lexend-exa font-bold text-sm uppercase hover:opacity-70 transition-opacity">
                      {item.name}
                    </Link>
                    <p className="text-gray-600 mt-1">₦{item.price.toLocaleString()}</p>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="flex items-center border border-black bg-white">
                      <button onClick={() => updateQty(item.id, item.quantity - 1)} className="px-3 py-1 hover:bg-black/5 font-bold">-</button>
                      <span className="px-3 py-1 text-sm font-bold">{item.quantity}</span>
                      <button onClick={() => updateQty(item.id, item.quantity + 1)} className="px-3 py-1 hover:bg-black/5 font-bold">+</button>
                    </div>
                    
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 transition-colors">
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            <Link href="/#collection" className="text-sm font-bold underline mt-4 inline-block hover:opacity-70">
              CONTINUE SHOPPING
            </Link>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-1/3">
            <div className="bg-white/50 border border-[var(--color-beige-dark)] p-8 sticky top-32">
              <h2 className="font-lexend-exa text-lg font-bold mb-6 border-b border-[var(--color-beige-dark)] pb-4">
                ORDER SUMMARY
              </h2>
              
              <div className="flex justify-between mb-4 text-sm">
                <span>Subtotal</span>
                <span className="font-bold">₦{cartTotal.toLocaleString()}</span>
              </div>
              
              <div className="flex justify-between mb-6 text-sm">
                <span>Shipping</span>
                <span className="text-gray-500 italic">Calculated at checkout</span>
              </div>
              
              <div className="flex justify-between mb-8 border-t border-[var(--color-beige-dark)] pt-4">
                <span className="font-bold">Total</span>
                <span className="font-bold text-lg">₦{cartTotal.toLocaleString()}</span>
              </div>

              <Link href="/checkout" className="block w-full text-center bg-pink hover:brightness-95 transition-all text-black font-bold uppercase py-4 text-sm">
                CHECKOUT
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
