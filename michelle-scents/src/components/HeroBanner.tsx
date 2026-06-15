import Image from "next/image";
import Link from "next/link";

export default function HeroBanner() {
  return (
    <section className="w-full bg-pink h-[70vw] md:h-[55vw] flex relative overflow-hidden">
      <div className="w-[60%] flex flex-col justify-center px-6 md:px-16 z-10">
        <h1 className="font-josefin-slab font-bold text-3xl md:text-[64px] leading-none text-black mb-2 md:mb-6">
          FAIRE TOURNER LES TETÊS
        </h1>
        <p className="font-hubballi uppercase tracking-[0.2em] md:tracking-[0.3em] text-xs md:text-sm text-black mb-6 md:mb-10">
          BE THE REASON FOR EVERY TURN
        </p>
        <div>
          <Link href="#collection" className="bg-black text-white rounded-full px-6 py-3 md:px-8 md:py-4 text-xs md:text-sm font-bold inline-flex items-center hover:bg-gray-800 transition-colors">
            DISCOVER &rarr;
          </Link>
        </div>
      </div>
      <div className="w-[40%] absolute right-0 top-0 bottom-0">
        <Image
          src="/model picture 1.webp"
          alt="Model"
          fill
          className="object-cover object-left"
          priority
        />
      </div>
    </section>
  );
}
