import React from "react";
import Link from "next/link";
import { Crown } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#070E1D] text-[#FAF6F0]/80 py-14 border-t border-[#C59B4B]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <Crown className="w-6 h-6 text-[#C59B4B]" />
          <div>
            <p className="font-serif text-xl tracking-[0.18em] text-[#FAF6F0] font-semibold">
              LA REGINA
            </p>
            <p className="text-[10px] tracking-[0.3em] text-[#C59B4B] uppercase">
              Portfolio Demo · Italian Dining
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-[0.2em]">
          <Link href="/story" className="hover:text-[#C59B4B] transition-colors">
            Story
          </Link>
          <Link href="/menu" className="hover:text-[#C59B4B] transition-colors">
            3D Menu
          </Link>
          <Link href="/drinks" className="hover:text-[#C59B4B] transition-colors">
            Drinks
          </Link>
          <Link href="/weddings" className="hover:text-[#C59B4B] transition-colors">
            Weddings
          </Link>
          <Link href="/reservations" className="hover:text-[#C59B4B] transition-colors">
            Reservations
          </Link>
        </div>

        <p className="text-xs text-[#FAF6F0]/50 text-center md:text-right">
          &copy; 2026 Agency Portfolio Demo.
        </p>
      </div>
    </footer>
  );
}
