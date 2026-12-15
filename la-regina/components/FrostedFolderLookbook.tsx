"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Wine,
  Images,
  Calendar,
  Utensils,
  Sparkles,
  Crown,
  ArrowRight,
  FolderOpen,
  X,
} from "lucide-react";

type TabId = "food" | "drinks" | "gallery" | "reservations";

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "food", label: "3D Food Menu", icon: <BookOpen className="w-4 h-4" /> },
  { id: "drinks", label: "3D Drinks Book", icon: <Wine className="w-4 h-4" /> },
  { id: "gallery", label: "Gallery", icon: <Images className="w-4 h-4" /> },
  { id: "reservations", label: "Reservations", icon: <Calendar className="w-4 h-4" /> },
];

export default function FrostedFolderLookbook() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("food");
  const [resBranch, setResBranch] = useState<"table" | "hall" | null>(null);

  return (
    <section className="relative min-h-screen w-full bg-[#070E1D] text-[#FAF6F0] flex flex-col items-center justify-center overflow-hidden px-4 py-24">
      {/* Ambient Cinematic Background */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1920&q=85"
          alt="La Regina ambient background"
          className="w-full h-full object-cover opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070E1D]/90 via-[#0B162C]/80 to-[#070E1D]/95" />
      </div>

      {/* Header */}
      <div className="relative z-10 text-center max-w-2xl mx-auto mb-8">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="h-[1px] w-10 bg-[#C59B4B]/60" />
          <Crown className="w-5 h-5 text-[#C59B4B]" />
          <span className="h-[1px] w-10 bg-[#C59B4B]/60" />
        </div>
        <h1 className="font-serif text-5xl sm:text-7xl font-semibold tracking-[0.12em]">
          LA REGINA
        </h1>
        <p className="mt-2 font-serif italic text-lg text-[#F1E8DA]/80">
          An Invitation to Dine Together — Italian Style
        </p>
      </div>

      {/* Frosted Folder Lookbook */}
      <div className="relative z-10 w-full max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              onClick={() => setIsOpen(true)}
              className="group cursor-pointer mx-auto max-w-md"
            >
              {/* Stacked Frosted Folder Tabs */}
              <div className="mx-8 h-3.5 rounded-t-2xl bg-white/10 border-t border-x border-white/20 backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-1.5" />
              <div className="mx-4 h-3.5 rounded-t-2xl bg-white/15 border-t border-x border-white/25 backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-1" />

              {/* Frosted Folder Front */}
              <div className="rounded-2xl bg-white/10 backdrop-blur-2xl border border-white/25 p-10 text-center shadow-[0_30px_80px_rgba(0,0,0,0.7)] transition-all duration-300 group-hover:border-[#C59B4B]/70">
                <FolderOpen className="w-12 h-12 text-[#C59B4B] mx-auto mb-4" />
                <p className="text-[11px] uppercase tracking-[0.35em] text-[#C59B4B] mb-2">
                  Frosted Lookbook
                </p>
                <h2 className="font-serif text-3xl font-semibold mb-3">
                  Open La Regina
                </h2>
                <p className="text-xs text-[#F1E8DA]/75 mb-6">
                  Tap to open the frosted lookbook
                </p>
                <span className="inline-flex items-center gap-2 px-6 py-3 bg-[#C59B4B] text-[#070E1D] text-xs uppercase tracking-[0.2em] font-semibold rounded-full">
                  Open Folder
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              {/* Top Frosted Folder Tabs */}
              <div className="flex flex-wrap items-end gap-1.5 px-4">
                {TABS.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setActiveTab(tab.id);
                        if (tab.id !== "reservations") setResBranch(null);
                      }}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs uppercase tracking-wider font-semibold backdrop-blur-xl border-t border-x transition-all ${
                        active
                          ? "bg-white/20 border-[#C59B4B]/70 text-[#FAF6F0] -mb-[1px] z-10"
                          : "bg-white/5 border-white/15 text-[#FAF6F0]/65 hover:bg-white/10"
                      }`}
                    >
                      <span className="text-[#C59B4B]">{tab.icon}</span>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}

                <button
                  onClick={() => {
                    setIsOpen(false);
                    setResBranch(null);
                  }}
                  aria-label="Close lookbook"
                  className="ml-auto mb-1.5 p-2 rounded-full bg-white/10 hover:bg-[#C59B4B] text-[#FAF6F0] hover:text-[#070E1D] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Frosted Folder Body */}
              <div className="rounded-b-2xl rounded-tr-2xl bg-white/10 backdrop-blur-2xl border border-white/25 p-8 sm:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.75)] min-h-[300px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {activeTab === "food" && (
                    <motion.div
                      key="tab-food"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-4"
                    >
                      <p className="text-xs uppercase tracking-[0.3em] text-[#C59B4B]">
                        Banquet Collection
                      </p>
                      <h3 className="font-serif text-3xl sm:text-4xl font-semibold">
                        Interactive 3D Food Menu
                      </h3>
                      <p className="text-sm text-[#F1E8DA]/80 max-w-xl leading-relaxed">
                        Turn the pages of our physical 3D banquet book featuring
                        Roma ($45 P/P), Milano ($51 P/P), Sienna ($61 P/P), and
                        Venezia ($69 P/P) sharing-style menus.
                      </p>
                      <Link
                        href="/menu"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#C59B4B] hover:bg-[#FAF6F0] text-[#070E1D] text-xs uppercase tracking-[0.2em] font-semibold rounded-full transition-colors mt-2"
                      >
                        Open 3D Food Book
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  )}

                  {activeTab === "drinks" && (
                    <motion.div
                      key="tab-drinks"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-4"
                    >
                      <p className="text-xs uppercase tracking-[0.3em] text-[#C59B4B]">
                        Cellar &amp; Bar
                      </p>
                      <h3 className="font-serif text-3xl sm:text-4xl font-semibold">
                        Interactive 3D Drinks Book
                      </h3>
                      <p className="text-sm text-[#F1E8DA]/80 max-w-xl leading-relaxed">
                        Flip through our 3D drinks &amp; wine book featuring
                        Italian Aperitivi, Prosecco, Chianti Classico, sodas,
                        and digestivi with full pricing.
                      </p>
                      <Link
                        href="/drinks"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#C59B4B] hover:bg-[#FAF6F0] text-[#070E1D] text-xs uppercase tracking-[0.2em] font-semibold rounded-full transition-colors mt-2"
                      >
                        Open 3D Drinks Book
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  )}

                  {activeTab === "gallery" && (
                    <motion.div
                      key="tab-gallery"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-4"
                    >
                      <p className="text-xs uppercase tracking-[0.3em] text-[#C59B4B]">
                        Atmosphere &amp; Heritage
                      </p>
                      <h3 className="font-serif text-3xl sm:text-4xl font-semibold">
                        Restaurant Gallery &amp; Story
                      </h3>
                      <p className="text-sm text-[#F1E8DA]/80 max-w-xl leading-relaxed">
                        Explore our dining room, handmade pasta craft, chef&apos;s
                        philosophy, and hours.
                      </p>
                      <Link
                        href="/story"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#C59B4B] hover:bg-[#FAF6F0] text-[#070E1D] text-xs uppercase tracking-[0.2em] font-semibold rounded-full transition-colors mt-2"
                      >
                        View Gallery &amp; Story
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </motion.div>
                  )}

                  {activeTab === "reservations" && (
                    <motion.div
                      key="tab-reservations"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-5"
                    >
                      <p className="text-xs uppercase tracking-[0.3em] text-[#C59B4B]">
                        Select Reservation Branch
                      </p>
                      <h3 className="font-serif text-3xl sm:text-4xl font-semibold">
                        Table or Hall?
                      </h3>

                      {/* Two Frosted Sub-Branches */}
                      <div className="flex flex-wrap gap-3">
                        <button
                          onClick={() => setResBranch("table")}
                          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold border transition-all ${
                            resBranch === "table"
                              ? "bg-[#C59B4B] text-[#070E1D] border-[#C59B4B]"
                              : "bg-white/10 text-[#FAF6F0] border-white/25 hover:border-[#C59B4B]"
                          }`}
                        >
                          <Utensils className="w-4 h-4" />
                          Table Reservation
                        </button>
                        <button
                          onClick={() => setResBranch("hall")}
                          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-semibold border transition-all ${
                            resBranch === "hall"
                              ? "bg-[#C59B4B] text-[#070E1D] border-[#C59B4B]"
                              : "bg-white/10 text-[#FAF6F0] border-white/25 hover:border-[#C59B4B]"
                          }`}
                        >
                          <Sparkles className="w-4 h-4" />
                          Hall &amp; Private Events
                        </button>
                      </div>

                      {resBranch === "table" && (
                        <div className="pt-2">
                          <p className="text-sm text-[#F1E8DA]/80 mb-3">
                            Reserve a table for lunch, dinner, or group
                            sharing-style dining.
                          </p>
                          <Link
                            href="/reservations"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[#C59B4B] text-[#070E1D] text-xs uppercase tracking-[0.2em] font-semibold rounded-full"
                          >
                            Proceed to Table Booking
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      )}

                      {resBranch === "hall" && (
                        <div className="pt-2">
                          <p className="text-sm text-[#F1E8DA]/80 mb-3">
                            Inquire about weddings, receptions, engagement
                            dinners, and private hall bookings.
                          </p>
                          <Link
                            href="/weddings"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[#C59B4B] text-[#070E1D] text-xs uppercase tracking-[0.2em] font-semibold rounded-full"
                          >
                            Proceed to Hall &amp; Events
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
