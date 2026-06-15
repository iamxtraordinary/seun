import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const lexendExa = localFont({
  src: "../../public/fonts/Lexend_Exa/static/LexendExa-Regular.ttf",
  variable: "--font-lexend-exa",
});

const lemonMilk = localFont({
  src: "../../public/fonts/Lemon milk/LEMONMILK-Bold.otf",
  variable: "--font-lemon-milk",
});

const lexendMega = localFont({
  src: "../../public/fonts/Lexend_Mega/static/LexendMega-Regular.ttf",
  variable: "--font-lexend-mega",
});

const josefinSlab = localFont({
  src: "../../public/fonts/Josefin_Slab/static/JosefinSlab-Bold.ttf",
  variable: "--font-josefin-slab",
});

const hubballi = localFont({
  src: "../../public/fonts/Hubballi/Hubballi-Regular.ttf",
  variable: "--font-hubballi",
});

const kronaOne = localFont({
  src: "../../public/fonts/krona one/KronaOne-Regular.ttf",
  variable: "--font-krona-one",
});

const lancelot = localFont({
  src: "../../public/fonts/Lancelot/Lancelot-Regular.ttf",
  variable: "--font-lancelot",
});

import { CartProvider } from "../context/CartContext";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Michelle Scents | Luxury Perfume",
  description: "Nigeria's premier online luxury perfume store.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lexendExa.variable} ${lemonMilk.variable} ${lexendMega.variable} ${josefinSlab.variable} ${hubballi.variable} ${kronaOne.variable} ${lancelot.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
