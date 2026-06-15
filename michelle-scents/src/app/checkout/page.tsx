"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "../../context/CartContext";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { items, cartTotal } = useCart();
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
  });

  if (items.length === 0) {
    router.push("/cart");
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    
    let message = `*NEW ORDER - MICHELLE SCENTS*\n\n`;
    message += `*Customer Details*\n`;
    message += `Name: ${formData.fullName}\n`;
    message += `Email: ${formData.email}\n`;
    message += `Phone: ${formData.phone}\n`;
    message += `Address: ${formData.address}, ${formData.city}, ${formData.state}\n\n`;
    message += `*Order Items*\n`;
    
    items.forEach((item, index) => {
      message += `${index + 1}. ${item.name} - Qty: ${item.quantity} (₦${(item.price * item.quantity).toLocaleString()})\n`;
    });
    
    message += `\n*Total:* ₦${cartTotal.toLocaleString()}\n`;
    
    const whatsappUrl = `https://wa.me/2348104539052?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="bg-[var(--color-beige-mid)] min-h-screen py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-12">
        
        {/* Checkout Form */}
        <div className="w-full lg:w-3/5">
          <h1 className="font-lexend-mega text-2xl font-bold mb-8 uppercase tracking-widest">
            CHECKOUT
          </h1>

          <form onSubmit={handleWhatsAppCheckout} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" name="fullName" placeholder="Full Name" required onChange={handleChange} className="w-full p-4 outline-none border border-[var(--color-beige-dark)] bg-white/80 text-sm" />
              <input type="email" name="email" placeholder="Email Address" required onChange={handleChange} className="w-full p-4 outline-none border border-[var(--color-beige-dark)] bg-white/80 text-sm" />
            </div>
            
            <input type="tel" name="phone" placeholder="Phone Number" required onChange={handleChange} className="w-full p-4 outline-none border border-[var(--color-beige-dark)] bg-white/80 text-sm" />
            <input type="text" name="address" placeholder="Delivery Address" required onChange={handleChange} className="w-full p-4 outline-none border border-[var(--color-beige-dark)] bg-white/80 text-sm" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" name="city" placeholder="City" required onChange={handleChange} className="w-full p-4 outline-none border border-[var(--color-beige-dark)] bg-white/80 text-sm" />
              <input type="text" name="state" placeholder="State" required onChange={handleChange} className="w-full p-4 outline-none border border-[var(--color-beige-dark)] bg-white/80 text-sm" />
            </div>

            <button type="submit" className="w-full bg-[#25D366] text-white font-bold uppercase tracking-widest py-4 mt-4 hover:brightness-95 transition-all text-sm">
              PAY WITH WHATSAPP
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-2/5">
          <div className="bg-white/50 border border-[var(--color-beige-dark)] p-8 sticky top-32">
            <h2 className="font-lexend-exa text-lg font-bold mb-6 border-b border-[var(--color-beige-dark)] pb-4">
              ORDER SUMMARY
            </h2>
            
            <div className="flex flex-col gap-4 mb-6 border-b border-[var(--color-beige-dark)] pb-6 max-h-[40vh] overflow-y-auto pr-2">
              {items.map(item => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="w-16 h-16 relative bg-[#E0D5C1] flex-shrink-0">
                    <Image src={`/${item.image}`} alt={item.name} fill className="object-cover mix-blend-multiply" />
                    <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-lexend-exa text-xs font-bold uppercase">{item.name}</p>
                  </div>
                  <p className="text-sm font-bold">₦{(item.price * item.quantity).toLocaleString()}</p>
                </div>
              ))}
            </div>
            
            <div className="flex justify-between mb-4 text-sm">
              <span>Subtotal</span>
              <span className="font-bold">₦{cartTotal.toLocaleString()}</span>
            </div>
            
            <div className="flex justify-between mb-6 text-sm">
              <span>Shipping</span>
              <span className="text-gray-500 italic">Calculated at checkout</span>
            </div>
            
            <div className="flex justify-between border-t border-[var(--color-beige-dark)] pt-4">
              <span className="font-bold">Total</span>
              <span className="font-bold text-lg">₦{cartTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
