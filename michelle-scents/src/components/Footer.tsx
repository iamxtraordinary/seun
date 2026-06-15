import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-beige-mid)] border-t border-[var(--color-beige-dark)] pt-16 pb-8 px-4 md:px-8 text-sm">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          {/* About Us */}
          <div>
            <h4 className="font-lexend-mega font-bold mb-4">ABOUT US</h4>
            <p className="text-gray-700 leading-relaxed">
              Michelle Scents is Nigeria's premier online perfume store, operating for almost 10 years in the fragrance industry. We offer all the major designer perfume brands with over 5000 fragrances in our database, consisting of designer perfumes, celebrity perfumes, niche perfumes and the finest luxury perfumes.
            </p>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="font-lexend-mega font-bold mb-4">CONTACT US</h4>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-pink" />
                Ikota, Lekki Lagos.
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-pink" />
                +234 8104539052
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-pink" />
                emmaokaka123@gmail.com
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-lexend-mega font-bold mb-4">INFORMATION</h4>
            <ul className="space-y-2 text-gray-700">
              <li><a href="#" className="hover:text-pink transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-pink transition-colors">Orders and Return</a></li>
              <li><a href="#" className="hover:text-pink transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-pink transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-pink transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-pink transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-pink transition-colors">Terms and Conditions</a></li>
              <li><a href="#" className="hover:text-pink transition-colors">Delivery Rates</a></li>
              <li><a href="#" className="hover:text-pink transition-colors">My Account</a></li>
            </ul>
          </div>

          {/* Shipping Partners */}
          <div>
            <h4 className="font-lexend-mega font-bold mb-4">SHIPPING PARTNERS</h4>
            <p className="text-gray-700 leading-relaxed">
              All items are shipped by reputable companies, we use GIG Logistics and Fedex Redstar for shipping outside Lagos. Shipping is processed within 1 working day, Lagos Orders are delivered the same day or next day (depending on location), while all Orders outside Lagos are delivered between 2 to 8 working days.
            </p>
          </div>

          {/* Join Our Mailing List */}
          <div>
            <h4 className="font-lexend-mega font-bold mb-4">JOIN OUR MAILING LIST</h4>
            <p className="text-gray-700 mb-4 text-xs">
              Subscribe to our newsletter and get 10% off your first purchase
            </p>
            <div className="flex bg-white rounded overflow-hidden shadow-sm border border-gray-200">
              <input
                type="email"
                placeholder="Email"
                className="w-full px-3 py-2 outline-none text-sm text-black"
              />
              <button className="bg-white text-pink px-3 hover:bg-gray-50 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[var(--color-beige-dark)] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="font-lexend-mega font-bold">PAYMENT</span>
            <div className="flex gap-2">
              <div className="w-8 h-5 bg-white rounded border border-gray-200"></div>
              <div className="w-8 h-5 bg-white rounded border border-gray-200"></div>
              <div className="w-8 h-5 bg-white rounded border border-gray-200"></div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-lexend-mega font-bold">FOLLOW US</span>
            <div className="flex gap-2">
              <a href="#" className="bg-white p-1.5 rounded hover:bg-gray-100 transition-colors">
                <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
              <a href="#" className="bg-white p-1.5 rounded hover:bg-gray-100 transition-colors">
                <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="#" className="bg-white p-1.5 rounded hover:bg-gray-100 transition-colors">
                <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
