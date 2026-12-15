"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Crown, BookOpen, Calendar, Wine, ChevronDown } from "lucide-react";

export default function ScrollMorphHero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.02, 1.1, 1.18]);
  const frameInset = useTransform(scrollYProgress, [0, 0.5], ["28px", "0px"]);
  const frameRadius = useTransform(scrollYProgress, [0, 0.5], ["20px", "0px"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 0.65, 0.85]);
  const titleY = useTransform(scrollYProgress, [0, 0.6], [0, -45]);
  const titleScale = useTransform(scrollYProgress, [0, 0.6], [1, 0.92]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative h-[160vh] bg-[#070E1D]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Cinematic Morphing Frame */}
        <motion.div
          style={{
            margin: frameInset,
            borderRadius: frameRadius,
          }}
          className="relative w-full h-full overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
        >
          <motion.img
            style={{ scale: imageScale }}
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=90"
            alt="La Regina Italian Restaurant cinematic dining room"
            className="w-full h-full object-cover object-center"
          />
          {/* Deep Navy Cinematic Vignette */}
          <motion.div
            style={{ opacity: overlayOpacity }}
            className="absolute inset-0 bg-gradient-to-b from-[#070E1D]/85 via-[#0B162C]/55 to-[#070E1D]/95"
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#070E1D_100%)] opacity-75" />
        </motion.div>

        {/* Gold Editorial Border */}
        <div className="pointer-events-none absolute inset-5 sm:inset-10 border border-[#C59B4B]/25 rounded-sm" />

        {/* Centerpiece Typography */}
        <motion.div
          style={{ y: titleY, scale: titleScale }}
          className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="h-[1px] w-12 bg-[#C59B4B]/70" />
            <Crown className="w-6 h-6 text-[#C59B4B]" />
            <span className="h-[1px] w-12 bg-[#C59B4B]/70" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="text-xs sm:text-sm uppercase tracking-[0.45em] text-[#C59B4B] mb-4 font-medium"
          >
            Benvenuto a
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25 }}
            className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-semibold tracking-[0.12em] text-[#FAF6F0] leading-none drop-shadow-2xl"
          >
            LA REGINA
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-5 font-serif italic text-xl sm:text-2xl md:text-3xl text-[#F1E8DA]/90 max-w-2xl"
          >
            An Invitation to Dine Together — Italian Style
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/menu"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#C59B4B] hover:bg-[#FAF6F0] text-[#070E1D] text-xs uppercase tracking-[0.22em] font-semibold transition-all duration-300 shadow-xl rounded-sm"
            >
              <BookOpen className="w-4 h-4" />
              Explore 3D Menu
            </Link>
            <Link
              href="/drinks"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#112240]/85 hover:bg-[#C59B4B] text-[#FAF6F0] hover:text-[#070E1D] text-xs uppercase tracking-[0.22em] font-semibold transition-all duration-300 border border-[#C59B4B]/50 backdrop-blur-sm rounded-sm"
            >
              <Wine className="w-4 h-4" />
              3D Drinks Book
            </Link>
            <Link
              href="/reservations"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#070E1D]/75 hover:bg-[#FAF6F0] text-[#FAF6F0] hover:text-[#070E1D] text-xs uppercase tracking-[0.22em] font-semibold transition-all duration-300 border border-[#FAF6F0]/35 backdrop-blur-sm rounded-sm"
            >
              <Calendar className="w-4 h-4" />
              Reserve a Table
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ opacity: scrollHintOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#FAF6F0]/70"
        >
          <span className="text-[10px] uppercase tracking-[0.35em]">
            Scroll
          </span>
          <ChevronDown className="w-5 h-5 animate-bounce text-[#C59B4B]" />
        </motion.div>
      </div>
    </section>
  );
}
