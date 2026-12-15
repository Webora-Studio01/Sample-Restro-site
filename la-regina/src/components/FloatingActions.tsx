"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Sparkles,
  MessageCircle,
  ArrowUp,
  BookOpen,
  Wine,
} from "lucide-react";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber.replace(/\D/g, "")}`
    : "/reservations";

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      <Link
        href="/menu"
        aria-label="Explore 3D Menu"
        className="group flex items-center gap-2.5 px-4 py-2.5 bg-[#C59B4B] hover:bg-[#FAF6F0] text-[#231712] rounded-full shadow-xl border border-[#231712]/20 transition-all duration-300 text-xs uppercase tracking-wider font-semibold"
      >
        <BookOpen className="w-4 h-4" />
        <span className="hidden sm:inline">3D Menu</span>
      </Link>

      <Link
        href="/drinks"
        aria-label="Drinks Menu"
        className="group flex items-center gap-2.5 px-4 py-2.5 bg-[#112240] hover:bg-[#C59B4B] text-[#FAF6F0] hover:text-[#070E1D] rounded-full shadow-xl border border-[#C59B4B]/40 transition-all duration-300 text-xs uppercase tracking-wider font-semibold"
      >
        <Wine className="w-4 h-4" />
        <span className="hidden sm:inline">Drinks Menu</span>
      </Link>

      <Link
        href="/reservations"
        aria-label="Book a Table"
        className="group flex items-center gap-2.5 px-4 py-2.5 bg-[#0B162C] hover:bg-[#C59B4B] text-[#FAF6F0] hover:text-[#070E1D] rounded-full shadow-xl border border-[#C59B4B]/40 transition-all duration-300 text-xs uppercase tracking-wider font-semibold"
      >
        <Calendar className="w-4 h-4" />
        <span className="hidden sm:inline">Book a Table</span>
      </Link>

      <Link
        href="/weddings"
        aria-label="Wedding & Events"
        className="group flex items-center gap-2.5 px-4 py-2.5 bg-[#231712] hover:bg-[#C59B4B] text-[#FAF6F0] hover:text-[#231712] rounded-full shadow-xl border border-[#C59B4B]/40 transition-all duration-300 text-xs uppercase tracking-wider font-semibold"
      >
        <Sparkles className="w-4 h-4 text-[#C59B4B] group-hover:text-[#231712]" />
        <span className="hidden sm:inline">Wedding &amp; Events</span>
      </Link>

      <a
        href={whatsappHref}
        target={whatsappNumber ? "_blank" : undefined}
        rel={whatsappNumber ? "noopener noreferrer" : undefined}
        aria-label="WhatsApp Contact"
        className="group flex items-center gap-2.5 px-4 py-2.5 bg-[#3F4D36] hover:bg-[#C59B4B] text-[#FAF6F0] hover:text-[#231712] rounded-full shadow-xl border border-[#C59B4B]/40 transition-all duration-300 text-xs uppercase tracking-wider font-semibold"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to Top"
            className="p-3 bg-[#FAF6F0] hover:bg-[#C59B4B] text-[#231712] rounded-full shadow-xl border border-[#231712]/20 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
