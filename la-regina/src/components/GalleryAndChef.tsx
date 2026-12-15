"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Clock, Phone, X, Quote } from "lucide-react";

const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85",
    caption: "Warm, intimate dining room",
  },
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85",
    caption: "Artisanal Italian plating",
  },
  {
    src: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=1200&q=85",
    caption: "Handmade pasta & slow-cooked sauces",
  },
  {
    src: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=85",
    caption: "Curated Italian wine selection",
  },
];

export default function GalleryAndChef() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      {/* Interactive Gallery */}
      <section id="gallery" className="py-20 sm:py-28 bg-[#FAF6F0] text-[#231712]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="h-[1px] w-8 bg-[#C59B4B]" />
              <span className="text-xs uppercase tracking-[0.35em] text-[#6B1D2F] font-semibold">
                Atmosphere
              </span>
              <span className="h-[1px] w-8 bg-[#C59B4B]" />
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold">
              La Regina Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GALLERY_IMAGES.map((img, i) => (
              <motion.button
                key={i}
                onClick={() => setSelectedImage(img.src)}
                whileHover={{ y: -4 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-sm shadow-md border border-[#C59B4B]/20 text-left"
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#231712]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#FAF6F0]">
                    {img.caption}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-[#231712]/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              onClick={() => setSelectedImage(null)}
              aria-label="Close gallery image"
              className="absolute top-6 right-6 text-[#FAF6F0] hover:text-[#C59B4B]"
            >
              <X className="w-8 h-8" />
            </button>
            <img
              src={selectedImage}
              alt="Gallery preview"
              className="max-h-[85vh] max-w-full rounded-sm shadow-2xl border border-[#C59B4B]/40"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chef's Philosophy & Location/Hours */}
      <section className="py-16 sm:py-20 bg-[#3F4D36] text-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <Quote className="w-8 h-8 text-[#C59B4B]" />
            <h3 className="font-serif text-3xl sm:text-4xl italic leading-snug">
              &ldquo;Crafted to suit a range of tastes and dietary needs, and
              served with the warmth and generosity that defines true Italian
              hospitality.&rdquo;
            </h3>
            <p className="text-xs uppercase tracking-[0.25em] text-[#C59B4B]">
              Team La Regina — Kitchen & Hospitality
            </p>
          </div>

          <div className="bg-[#231712]/40 border border-[#C59B4B]/30 p-8 rounded-sm grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#C59B4B]">
                <MapPin className="w-4 h-4" />
                <span className="text-xs uppercase tracking-[0.2em] font-semibold">
                  Location
                </span>
              </div>
              <p className="text-sm text-[#FAF6F0]/85">
                Configure your restaurant street address &amp; suburb here
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#C59B4B]">
                <Clock className="w-4 h-4" />
                <span className="text-xs uppercase tracking-[0.2em] font-semibold">
                  Opening Hours
                </span>
              </div>
              <p className="text-sm text-[#FAF6F0]/85">
                Tue – Sun: Lunch &amp; Dinner
                <br />
                (Configure exact hours)
              </p>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <div className="flex items-center gap-2 text-[#C59B4B]">
                <Phone className="w-4 h-4" />
                <span className="text-xs uppercase tracking-[0.2em] font-semibold">
                  Contact
                </span>
              </div>
              <p className="text-sm text-[#FAF6F0]/85">
                For weekly Arancini flavours, dietary requests, or private
                bookings, use our reservation or event inquiry forms below.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
