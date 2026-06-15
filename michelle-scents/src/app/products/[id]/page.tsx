"use client";

import { use } from "react";
import Image from "next/image";
import { useState } from "react";
import { products } from "../../../data/products";
import ProductCard from "../../../components/ProductCard";
import { useCart } from "../../../context/CartContext";
import { notFound } from "next/navigation";

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const product = products.find((p) => p.id === resolvedParams.id);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) return notFound();

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addToCart(product);
    }
  };

  return (
    <div className="bg-[var(--color-beige-mid)] min-h-screen">
      {/* Product Split */}
      <div className="flex flex-col md:flex-row max-w-7xl mx-auto border-b border-[var(--color-beige-dark)]">
        <div className="w-full md:w-[60%] aspect-square md:aspect-auto md:min-h-[80vh] relative bg-[#E0D5C1]">
          <Image
            src={`/${product.image}`}
            alt={product.name}
            fill
            className="object-contain p-12 mix-blend-multiply"
          />
        </div>
        
        <div className="w-full md:w-[40%] flex flex-col justify-center px-8 py-16 md:p-16">
          <h1 className="font-lexend-exa text-3xl md:text-4xl font-bold uppercase mb-4 text-black">
            {product.name}
          </h1>
          <p className="text-xl md:text-2xl text-black mb-8 font-semibold">
            ₦{product.price.toLocaleString()}
          </p>
          
          <p className="text-gray-700 leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <span className="bg-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-black border border-gray-200">
              Top: Bergamot
            </span>
            <span className="bg-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-black border border-gray-200">
              Heart: Jasmine
            </span>
            <span className="bg-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-black border border-gray-200">
              Base: Musk
            </span>
          </div>

          <div className="flex items-center gap-6 mb-8">
            <div className="flex items-center border border-black bg-transparent">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2 hover:bg-black/5 text-black font-bold">-</button>
              <span className="px-4 py-2 font-bold text-black">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-4 py-2 hover:bg-black/5 text-black font-bold">+</button>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button
              onClick={handleAddToCart}
              className="w-full bg-pink hover:brightness-95 transition-all text-black font-bold uppercase py-4 text-sm"
            >
              ADD TO CART
            </button>
            <button
              className="w-full bg-black hover:bg-gray-800 transition-colors text-white font-bold uppercase py-4 text-sm"
            >
              BUY NOW
            </button>
          </div>
        </div>
      </div>

      {/* You May Also Like */}
      <section className="px-6 md:px-16 py-20 max-w-7xl mx-auto w-full">
        <h3 className="font-lexend-exa text-center text-xl md:text-2xl font-bold mb-12 uppercase tracking-widest">
          YOU MAY ALSO LIKE
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
