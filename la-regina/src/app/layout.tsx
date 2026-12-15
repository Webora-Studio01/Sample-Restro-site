import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Regina Italian Restaurant | Luxury Dining & Banquet Experience",
  description:
    "Experience authentic Italian sharing-style dining at La Regina. Explore our interactive 3D banquet menu, reserve your table, or plan your wedding & private event.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}>
      <body className="bg-[#FAF6F0] text-[#231712] font-sans antialiased selection:bg-[#6B1D2F] selection:text-[#FAF6F0]">
        {children}
      </body>
    </html>
  );
}
