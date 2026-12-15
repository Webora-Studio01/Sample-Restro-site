"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { SIGNATURE_DISHES } from "@/data/menu";

export default function SignatureDishes() {
  return (
    <section
      id="signature-dishes"
      className="py-20 sm:py-28 bg-[#F1E8DA] text-[#231712]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-[#C59B4B]" />
              <span className="text-xs uppercase tracking-[0.35em] text-[#6B1D2F] font-semibold">
                From Our Kitchen
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#231712]">
              Signature Banquet Dishes
            </h2>
          </div>

          <a
            href="#menu-book"
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#6B1D2F] hover:bg-[#231712] text-[#FAF6F0] text-xs uppercase tracking-[0.2em] font-semibold transition-colors rounded-sm self-start md:self-auto"
          >
            <BookOpen className="w-4 h-4 text-[#C59B4B]" />
            Explore Full 3D Menu
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {SIGNATURE_DISHES.map((dish, idx) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className={`group bg-[#FAF6F0] border border-[#C59B4B]/25 rounded-sm overflow-hidden shadow-md hover:shadow-xl transition-all duration-500 ${
                idx % 2 === 1 ? "md:translate-y-6" : ""
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-[#231712]/85 backdrop-blur-sm text-[#C59B4B] px-3 py-1 text-[11px] uppercase tracking-[0.18em] font-semibold rounded-sm">
                  {dish.price}
                </div>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#3F4D36] font-semibold mb-1">
                  {dish.menu}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231712] mb-2">
                  {dish.name}
                </h3>
                <p className="text-sm text-[#231712]/75 leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
