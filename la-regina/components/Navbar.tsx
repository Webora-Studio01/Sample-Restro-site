"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Crown } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "3D Menu", href: "/menu" },
  { label: "Drinks", href: "/drinks" },
  { label: "Story", href: "/story" },
  { label: "Weddings & Events", href: "/weddings" },
  { label: "Reservations", href: "/reservations" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHome
          ? "bg-[#070E1D]/95 backdrop-blur-md border-b border-[#C59B4B]/20 py-3 shadow-lg"
          : "bg-gradient-to-b from-[#070E1D]/85 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <Crown className="w-6 h-6 text-[#C59B4B] transition-transform duration-300 group-hover:scale-110" />
          <div className="flex flex-col">
            <span className="font-serif text-xl sm:text-2xl tracking-[0.18em] text-[#FAF6F0] font-semibold leading-none">
              LA REGINA
            </span>
            <span className="text-[9px] tracking-[0.35em] text-[#C59B4B] uppercase mt-1">
              Italian Restaurant
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs uppercase tracking-[0.2em] transition-colors duration-200 font-medium ${
                  active
                    ? "text-[#C59B4B]"
                    : "text-[#FAF6F0]/85 hover:text-[#C59B4B]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/reservations"
            className="px-5 py-2.5 bg-[#112240] hover:bg-[#C59B4B] text-[#FAF6F0] hover:text-[#070E1D] text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 border border-[#C59B4B]/50 rounded-sm"
          >
            Book a Table
          </Link>
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation menu"
          className="lg:hidden text-[#FAF6F0] p-2 hover:text-[#C59B4B] transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#231712] border-b border-[#C59B4B]/20 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm uppercase tracking-[0.2em] text-[#FAF6F0]/90 hover:text-[#C59B4B] py-2 border-b border-[#FAF6F0]/10"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/reservations"
                onClick={() => setMobileOpen(false)}
                className="mt-2 text-center px-5 py-3 bg-[#6B1D2F] text-[#FAF6F0] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm"
              >
                Book a Table
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
