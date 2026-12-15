"use client";

import React, { useState } from "react";
import { Calendar, Clock, Users, CheckCircle2, AlertCircle } from "lucide-react";

const TIME_SLOTS = [
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
];

export default function ReservationSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "2",
    date: "",
    time: "7:00 PM",
    specialRequests: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [myReservations, setMyReservations] = useState<
    {
      reference_id: string;
      name: string;
      guests: number;
      date: string;
      time: string;
      status: string;
    }[]
  >([]);

  const [today, setToday] = useState("");

  const loadMyReservations = async () => {
    try {
      const res = await fetch("/api/reservations");
      if (res.ok) {
        const data = await res.json();
        setMyReservations(data.reservations || []);
      }
    } catch {
      // ignore
    }
  };

  React.useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/reservations");
        if (res.ok && active) {
          const data = await res.json();
          setMyReservations(data.reservations || []);
        }
      } catch {
        // ignore
      }
      if (active) {
        setToday(new Date().toISOString().split("T")[0]);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit reservation request.");
        return;
      }

      setStatus("success");
      setFeedback(data.message);
      loadMyReservations();
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <section
      id="reservations"
      className="py-20 sm:py-28 bg-[#FAF6F0] text-[#231712]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="h-[1px] w-8 bg-[#C59B4B]" />
            <span className="text-xs uppercase tracking-[0.35em] text-[#6B1D2F] font-semibold">
              Table Reservations
            </span>
            <span className="h-[1px] w-8 bg-[#C59B4B]" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold">
            Reserve Your Table
          </h2>
          <p className="mt-3 text-sm text-[#231712]/75">
            Join us for lunch, dinner, or a sharing-style banquet. All bookings
            are treated as a request until confirmed by our team.
          </p>
        </div>

        <div className="bg-[#F1E8DA] border border-[#C59B4B]/40 rounded-sm p-6 sm:p-10 shadow-xl">
          {status === "success" ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#3F4D36] mx-auto" />
              <h3 className="font-serif text-3xl font-semibold text-[#231712]">
                Reservation Request Received
              </h3>
              <p className="text-sm text-[#231712]/80 max-w-md mx-auto">
                {feedback}
              </p>
              <div>
                <button
                  onClick={() => {
                    setStatus("idle");
                    setForm({
                      name: "",
                      email: "",
                      phone: "",
                      guests: "2",
                      date: "",
                      time: "7:00 PM",
                      specialRequests: "",
                    });
                  }}
                  className="mt-4 text-xs uppercase tracking-widest text-[#6B1D2F] underline"
                >
                  Make another request
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {status === "error" && (
                <div className="flex items-center gap-2.5 p-4 bg-[#6B1D2F]/10 border border-[#6B1D2F]/40 text-[#6B1D2F] text-sm rounded-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#231712]/80 font-semibold mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-[#FAF6F0] border border-[#231712]/20 rounded-sm text-sm focus:outline-none focus:border-[#6B1D2F]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#231712]/80 font-semibold mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-[#FAF6F0] border border-[#231712]/20 rounded-sm text-sm focus:outline-none focus:border-[#6B1D2F]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#231712]/80 font-semibold mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+61 400 000 000"
                    className="w-full px-4 py-3 bg-[#FAF6F0] border border-[#231712]/20 rounded-sm text-sm focus:outline-none focus:border-[#6B1D2F]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#231712]/80 font-semibold mb-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#6B1D2F]" />
                      Number of Guests *
                    </span>
                  </label>
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF6F0] border border-[#231712]/20 rounded-sm text-sm focus:outline-none focus:border-[#6B1D2F]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#231712]/80 font-semibold mb-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#6B1D2F]" />
                      Reservation Date *
                    </span>
                  </label>
                  <input
                    type="date"
                    required
                    min={today}
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF6F0] border border-[#231712]/20 rounded-sm text-sm focus:outline-none focus:border-[#6B1D2F]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#231712]/80 font-semibold mb-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#6B1D2F]" />
                      Preferred Time *
                    </span>
                  </label>
                  <select
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF6F0] border border-[#231712]/20 rounded-sm text-sm focus:outline-none focus:border-[#6B1D2F]"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#231712]/80 font-semibold mb-2">
                  Special Requests &amp; Dietary Notes
                </label>
                <textarea
                  rows={3}
                  value={form.specialRequests}
                  onChange={(e) =>
                    setForm({ ...form, specialRequests: e.target.value })
                  }
                  placeholder="Allergies, banquet menu preference (Roma, Milano, Sienna, Venezia), or celebration details..."
                  className="w-full px-4 py-3 bg-[#FAF6F0] border border-[#231712]/20 rounded-sm text-sm focus:outline-none focus:border-[#6B1D2F]"
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full py-4 bg-[#6B1D2F] hover:bg-[#231712] text-[#FAF6F0] text-xs uppercase tracking-[0.25em] font-semibold transition-colors rounded-sm shadow-lg disabled:opacity-60"
              >
                {status === "loading"
                  ? "Submitting Request..."
                  : "Request Table Reservation"}
              </button>
            </form>
          )}
        </div>

        {myReservations.length > 0 && (
          <div className="mt-8 bg-[#FAF6F0] border border-[#C59B4B]/40 rounded-sm p-6 shadow-md">
            <h3 className="font-serif text-2xl font-semibold text-[#231712] mb-4">
              Your Recent Reservations
            </h3>
            <div className="divide-y divide-[#231712]/10">
              {myReservations.map((r) => (
                <div
                  key={r.reference_id}
                  className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm"
                >
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#6B1D2F] mr-3">
                      {r.reference_id}
                    </span>
                    <span className="font-medium">
                      {r.date} at {r.time}
                    </span>{" "}
                    · {r.guests} {r.guests === 1 ? "Guest" : "Guests"}
                  </div>
                  <span className="text-xs uppercase tracking-widest px-2.5 py-1 bg-[#F1E8DA] rounded-sm font-semibold text-[#3F4D36]">
                    {r.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
