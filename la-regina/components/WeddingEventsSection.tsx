"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, CheckCircle2, AlertCircle } from "lucide-react";

const EVENT_TYPES = [
  "Wedding Celebration",
  "Wedding Reception",
  "Engagement Dinner",
  "Anniversary Celebration",
  "Private Dining",
  "Corporate Event",
  "Custom Event Experience",
];

export default function WeddingEventsSection() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    eventType: "Wedding Celebration",
    preferredDate: "",
    guests: "40",
    venueRequirements: "",
    additionalDetails: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit event inquiry.");
        return;
      }
      setStatus("success");
      setReferenceId(data.referenceId);
      setFeedback(data.message);
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <section
      id="weddings"
      className="relative py-20 sm:py-28 bg-[#231712] text-[#FAF6F0] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Romantic Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#C59B4B]" />
              <span className="text-xs uppercase tracking-[0.35em] text-[#C59B4B]">
                Weddings &amp; Private Events
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-tight">
              Celebrate Life&apos;s Finest Moments at La Regina
            </h2>

            <p className="text-sm sm:text-base text-[#F1E8DA]/80 leading-relaxed">
              From intimate engagement dinners and anniversary celebrations to
              grand wedding receptions and corporate gatherings, our sharing-style
              banquet menus bring people together around unforgettable Italian
              hospitality.
            </p>

            <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#C59B4B]/30 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85"
                alt="Romantic Italian wedding reception dining"
                className="w-full h-full object-cover"
              />
            </div>

            <a
              href="#wedding-form"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C59B4B] hover:bg-[#FAF6F0] text-[#231712] text-xs uppercase tracking-[0.22em] font-semibold transition-colors rounded-sm"
            >
              <Sparkles className="w-4 h-4" />
              Plan Your Wedding
            </a>
          </motion.div>

          {/* Right Inquiry Form */}
          <div
            id="wedding-form"
            className="lg:col-span-7 bg-[#FAF6F0] text-[#231712] p-6 sm:p-10 rounded-sm border border-[#C59B4B]/40 shadow-2xl"
          >
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-2">
              Wedding &amp; Event Inquiry
            </h3>
            <p className="text-xs text-[#231712]/70 mb-6">
              Tell us about your celebration and our events team will tailor a
              bespoke banquet experience.
            </p>

            {status === "success" ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#3F4D36] mx-auto" />
                <h4 className="font-serif text-2xl font-semibold">
                  Inquiry Received
                </h4>
                <p className="text-sm text-[#231712]/80">{feedback}</p>
                <div className="inline-block bg-[#F1E8DA] px-4 py-2 border border-[#C59B4B]/40 text-xs uppercase tracking-widest font-semibold text-[#6B1D2F]">
                  Reference: {referenceId}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {status === "error" && (
                  <div className="flex items-center gap-2 p-3 bg-[#6B1D2F]/10 border border-[#6B1D2F]/40 text-[#6B1D2F] text-xs rounded-sm">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{feedback}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#F1E8DA]/60 border border-[#231712]/20 rounded-sm text-sm"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F1E8DA]/60 border border-[#231712]/20 rounded-sm text-sm"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Phone Number *"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F1E8DA]/60 border border-[#231712]/20 rounded-sm text-sm"
                  />
                  <select
                    value={form.eventType}
                    onChange={(e) =>
                      setForm({ ...form, eventType: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#F1E8DA]/60 border border-[#231712]/20 rounded-sm text-sm"
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  <input
                    type="date"
                    required
                    value={form.preferredDate}
                    onChange={(e) =>
                      setForm({ ...form, preferredDate: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#F1E8DA]/60 border border-[#231712]/20 rounded-sm text-sm"
                  />
                  <input
                    type="number"
                    min={1}
                    required
                    placeholder="Estimated Guests *"
                    value={form.guests}
                    onChange={(e) =>
                      setForm({ ...form, guests: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-[#F1E8DA]/60 border border-[#231712]/20 rounded-sm text-sm"
                  />
                </div>

                <input
                  type="text"
                  placeholder="Venue Requirements (e.g., Private Dining, Full Venue)"
                  value={form.venueRequirements}
                  onChange={(e) =>
                    setForm({ ...form, venueRequirements: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-[#F1E8DA]/60 border border-[#231712]/20 rounded-sm text-sm"
                />

                <textarea
                  rows={3}
                  placeholder="Additional Details, Banquet Menu Preference, or Dietary Notes..."
                  value={form.additionalDetails}
                  onChange={(e) =>
                    setForm({ ...form, additionalDetails: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-[#F1E8DA]/60 border border-[#231712]/20 rounded-sm text-sm"
                />

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full py-4 bg-[#6B1D2F] hover:bg-[#231712] text-[#FAF6F0] text-xs uppercase tracking-[0.25em] font-semibold transition-colors rounded-sm"
                >
                  {status === "loading"
                    ? "Sending Inquiry..."
                    : "Submit Event Inquiry"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
