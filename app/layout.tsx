import type { Metadata } from "next";
import { Playfair_Display, Cormorant_Garamond, Cinzel_Decorative, Outfit } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair",
  weight: ["400", "700", "900"]
});

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"], 
  variable: "--font-cormorant",
  weight: ["300", "400", "600"]
});

const cinzel = Cinzel_Decorative({ 
  subsets: ["latin"], 
  variable: "--font-cinzel",
  weight: ["400"]
});

const outfit = Outfit({ 
  subsets: ["latin"], 
  variable: "--font-outfit",
  weight: ["400", "500", "600"]
});

export const metadata: Metadata = {
  title: "Chhabra Sweets | Panipat's Finest Mithai Since 1951",
  description: "Handcrafted Indian sweets made with pure desi ghee. Serving Panipat since 1951. Kaju Katli, Ladoo, Barfi, Gulab Jamun & more. Order for weddings & events.",
  keywords: "Chhabra Sweets, Panipat sweets, mithai Panipat, Indian sweets, kaju katli Panipat, wedding sweets Haryana",
  openGraph: {
    title: "Chhabra Sweets — Panipat's Finest Since 1951",
    description: "Three generations of handcrafted mithai made with love.",
    url: "https://chhabra-sweets.vercel.app",
    siteName: "Chhabra Sweets",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable} ${cinzel.variable} ${outfit.variable}`}>
      <body className="font-body selection:bg-gold-primary selection:text-brown-deep">
        {children}
      </body>
    </html>
  );
}
