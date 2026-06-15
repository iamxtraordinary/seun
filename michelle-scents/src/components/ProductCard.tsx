"use client";

import Image from "next/image";
import Link from "next/link";
import { Product, useCart } from "../context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="group flex flex-col gap-3 transition-all hover:drop-shadow-xl bg-[var(--color-beige-mid)]">
      {/* Image Container */}
      <Link href={`/products/${product.id}`} className="block relative aspect-square bg-[#E0D5C1] overflow-hidden">
        <Image
          src={`/${product.image}`}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500 mix-blend-multiply"
        />
      </Link>

      {/* Info */}
      <div className="flex justify-between items-start pt-1 px-1">
        <Link href={`/products/${product.id}`} className="text-sm font-bold uppercase text-black max-w-[70%] leading-tight hover:opacity-70 transition-opacity">
          {product.name}
        </Link>
        <span className="text-sm text-black">
          ₦{product.price.toLocaleString()}
        </span>
      </div>

      {/* Button */}
      <button
        onClick={() => addToCart(product)}
        className="w-full bg-pink hover:brightness-95 transition-all text-black text-xs font-bold uppercase py-3 mt-1"
      >
        ADD TO CART
      </button>
    </div>
  );
}
