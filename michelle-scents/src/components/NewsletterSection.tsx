"use client";

import { ArrowRight } from "lucide-react";

export default function NewsletterSection() {
  return (
    <section className="bg-[var(--color-beige-dark)] py-24 px-4 text-center border-y border-[var(--color-beige-dark)]/50">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        <h2 className="font-lexend-mega text-2xl md:text-3xl font-bold uppercase tracking-[0.2em] mb-4">
          JOIN THE INNER CIRCLE
        </h2>
        <p className="text-sm md:text-base tracking-widest text-gray-800 mb-10">
          GET UPDATES ON WHEN YOUR FAVOURITE SCENTS ARE AVAILABLE
        </p>
        
        <form className="flex flex-col sm:flex-row w-full max-w-lg mx-auto shadow-sm" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="YOUR EMAIL ADDRESS"
            className="flex-1 px-6 py-4 outline-none text-sm bg-white text-black min-w-0 font-sans"
            required
          />
          <button
            type="submit"
            className="bg-pink text-black px-8 py-4 font-bold text-sm uppercase hover:brightness-95 transition-all whitespace-nowrap"
          >
            SUBSCRIBE
          </button>
        </form>
      </div>
    </section>
  );
}
