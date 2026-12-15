"use client";

import React from "react";
import { motion } from "framer-motion";
import { Utensils, Heart, Sparkles } from "lucide-react";

export default function StorySection() {
  return (
    <section
      id="story"
      className="relative py-20 sm:py-28 bg-[#FAF6F0] text-[#231712] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Image Composition */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden shadow-2xl border border-[#C59B4B]/30">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=85"
                alt="Warm Italian dining table at La Regina"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#231712]/50 via-transparent to-transparent" />
            </div>
            {/* Floating Accent Card */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#6B1D2F] text-[#FAF6F0] p-6 rounded-sm shadow-xl border border-[#C59B4B]/40 max-w-xs">
              <p className="font-serif italic text-lg leading-snug">
                &ldquo;Flavours that take you straight to a Sunday lunch in a
                bustling Italian home.&rdquo;
              </p>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#C59B4B] mt-3">
                — Team La Regina
              </p>
            </div>
          </motion.div>

          {/* Right Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C59B4B]" />
              <span className="text-xs uppercase tracking-[0.35em] text-[#6B1D2F] font-semibold">
                Our Philosophy
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight text-[#231712]">
              The Heart of Italian Dining Is Sharing
            </h2>

            <p className="text-base text-[#231712]/80 leading-relaxed">
              At La Regina, we believe that every gathering is an opportunity to
              slow down, enjoy beautiful food, and celebrate the company of
              others. Sharing food, stories, laughter, and unforgettable moments
              around the table is the soul of Italian hospitality.
            </p>

            <p className="text-base text-[#231712]/80 leading-relaxed">
              Our banquet offering reflects the way we grew up eating — large,
              generous dishes placed in the centre of the table, made with care,
              and meant to be enjoyed together. Think handmade pastas, fresh
              local produce, and slow-cooked sauces crafted with warmth and
              generosity.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#231712]/15">
              <div className="space-y-2">
                <Utensils className="w-5 h-5 text-[#6B1D2F]" />
                <h3 className="font-serif text-lg font-semibold">
                  Handmade Pastas
                </h3>
                <p className="text-xs text-[#231712]/70">
                  Crafted daily with traditional Italian technique.
                </p>
              </div>
              <div className="space-y-2">
                <Sparkles className="w-5 h-5 text-[#6B1D2F]" />
                <h3 className="font-serif text-lg font-semibold">
                  Fresh Local Produce
                </h3>
                <p className="text-xs text-[#231712]/70">
                  Seasonal ingredients paired with slow-cooked sauces.
                </p>
              </div>
              <div className="space-y-2">
                <Heart className="w-5 h-5 text-[#6B1D2F]" />
                <h3 className="font-serif text-lg font-semibold">
                  Sharing Style
                </h3>
                <p className="text-xs text-[#231712]/70">
                  Generous centre-table feasts for every occasion.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
