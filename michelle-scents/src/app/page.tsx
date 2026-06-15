"use client";

import { useState } from "react";
import HeroBanner from "../components/HeroBanner";
import ProductCard from "../components/ProductCard";
import PressSection from "../components/PressSection";
import NewsletterSection from "../components/NewsletterSection";
import { products } from "../data/products";
import Image from "next/image";

export default function Home() {
  const [activeTab, setActiveTab] = useState("ALL PRODUCTS");
  const tabs = ["ALL PRODUCTS", "GIFT SETS", "BRANDS", "NEW ARRIVALS", "MEN", "WOMEN", "UNISEX"];

  const bestSellers = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);
  const gridProducts = products.slice(0, 8);

  return (
    <div className="flex flex-col min-h-screen bg-[var(--color-beige-mid)]">
      <HeroBanner />

      {/* The Collection Label */}
      <div className="w-full bg-[var(--color-beige-mid)] py-12 px-6 md:px-16" id="collection">
        <h2 className="font-lexend-mega text-sm md:text-base uppercase tracking-[0.2em] font-bold">
          THE COLLECTION
        </h2>
      </div>

      {/* Best Seller Section */}
      <section className="px-6 md:px-16 pb-16 max-w-7xl mx-auto w-full">
        <h3 className="font-lexend-exa text-center text-xl md:text-2xl font-bold mb-12">BEST SELLER</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="px-6 md:px-16 pb-24 max-w-7xl mx-auto w-full">
        <h3 className="font-lexend-exa text-center text-xl md:text-2xl font-bold mb-12">NEW ARRIVALS</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Video Hero */}
      <section className="w-full aspect-video md:h-[80vh] relative bg-black border-b border-[var(--color-beige-dark)]">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-90"
        >
          <source src="/perfume video.mp4" type="video/mp4" />
        </video>
      </section>

      {/* Category Filter Tabs */}
      <div className="w-full bg-[var(--color-beige-mid)] border-b border-[var(--color-beige-dark)] sticky top-[73px] z-40">
        <div className="flex overflow-x-auto whitespace-nowrap hide-scrollbar max-w-7xl mx-auto px-4 md:px-8">
          {tabs.map((tab, idx) => (
            <div key={tab} className="flex items-center">
              <button
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-4 md:px-6 md:py-6 font-krona-one text-[10px] md:text-xs tracking-wider transition-colors ${
                  activeTab === tab ? "font-bold text-black border-b-2 border-black" : "text-gray-500 hover:text-black"
                }`}
              >
                {tab}
              </button>
              {idx < tabs.length - 1 && (
                <span className="text-gray-400 font-light mx-2">|</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <section className="px-6 md:px-16 py-16 md:py-24 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-16">
          {gridProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="flex justify-center">
          <button className="bg-transparent border border-black text-black hover:bg-black hover:text-white transition-colors px-12 py-3 font-bold text-xs uppercase tracking-widest">
            LOAD MORE
          </button>
        </div>
      </section>

      {/* About Hero Split Section */}
      <section className="flex flex-col md:flex-row w-full bg-[var(--color-beige-dark)] border-y border-[var(--color-beige-dark)]">
        <div className="w-full md:w-1/2 aspect-square md:aspect-auto relative bg-[#D4C5B1]">
          <Image
            src="/INTERLUDE.webp"
            alt="Perfumery"
            fill
            className="object-cover mix-blend-multiply p-8 md:p-16"
          />
        </div>
        <div className="w-full md:w-1/2 flex flex-col justify-center px-8 py-20 md:p-24 bg-[var(--color-beige-dark)]">
          <h2 className="font-lancelot text-4xl md:text-[52px] leading-tight text-black mb-8 italic">
            Perfumery as<br />slow craft.
          </h2>
          <p className="font-lexend-exa text-xs md:text-sm text-black tracking-wider uppercase mb-6 font-bold">
            HERE AT MICHELLE SCENTS WE SELL THE BEST SCENTS WHICH GETS HEADS TURNING.
          </p>
          <p className="text-sm md:text-base text-gray-800 leading-relaxed max-w-md font-sans">
            No shortcuts. No dilution. Only the finest raw materials, sourced directly from their origins
          </p>
        </div>
      </section>

      <PressSection />
      <NewsletterSection />
    </div>
  );
}
