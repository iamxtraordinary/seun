export default function PressSection() {
  const press = [
    { quote: "Auréa has quietly redefined what a niche perfume house can be. Nuit Absolue alone is worth the pilgrimage.", author: "The Perfume Gazette" },
    { quote: "There is a stillness to each fragrance that is almost meditative. They ask nothing of you except your full attention.", author: "Vogue Paris" },
    { quote: "Velours Noir is the kind of scent that makes strangers stop you on the street. Rare, assured, completely addictive.", author: "Wallpaper" },
  ];

  return (
    <section className="bg-[var(--color-beige-mid)] py-20 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-lexend-mega text-center text-xl md:text-2xl uppercase tracking-[0.3em] font-bold mb-16">
          PRESS AND ACCLAIM
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0">
          {press.map((item, idx) => (
            <div key={idx} className={`flex flex-col px-6 md:px-12 ${idx !== 0 ? 'md:border-l border-[var(--color-beige-dark)]' : ''}`}>
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path>
                  </svg>
                ))}
              </div>
              <p className="italic text-sm text-gray-800 leading-relaxed mb-6">
                "{item.quote}"
              </p>
              <p className="font-bold text-xs uppercase tracking-wider">
                {item.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
