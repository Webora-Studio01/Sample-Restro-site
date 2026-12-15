"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Lock, Calendar, Sparkles, Check, X, Trash2 } from "lucide-react";

interface ReservationRow {
  id: number;
  reference_id: string;
  name: string;
  email: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  special_requests: string;
  status: string;
}

interface EventRow {
  id: number;
  reference_id: string;
  full_name: string;
  email: string;
  phone: string;
  event_type: string;
  preferred_date: string;
  guests: number;
  venue_requirements: string;
  additional_details: string;
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [error, setError] = useState("");
  const [reservations, setReservations] = useState<ReservationRow[]>([]);
  const [events, setEvents] = useState<EventRow[]>([]);

  const fetchAdminData = async (pwd: string) => {
    const res = await fetch("/api/admin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: pwd }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Unauthorized");
      return false;
    }
    setReservations(data.reservations || []);
    setEvents(data.events || []);
    setAuthed(true);
    sessionStorage.setItem("lr_admin_pwd", pwd);
    return true;
  };

  useEffect(() => {
    const saved = sessionStorage.getItem("lr_admin_pwd");
    if (!saved) return;
    let active = true;
    (async () => {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: saved }),
      });
      if (!res.ok || !active) return;
      const data = await res.json();
      if (!active) return;
      setPassword(saved);
      setReservations(data.reservations || []);
      setEvents(data.events || []);
      setAuthed(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    await fetchAdminData(password);
  };

  const handleStatusChange = async (
    id: number,
    status: "confirmed" | "cancelled"
  ) => {
    await fetch("/api/admin", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password, id, status }),
    });
    await fetchAdminData(password);
  };

  const handleDelete = async (id: number) => {
    await fetch("/api/admin", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password, id }),
    });
    await fetchAdminData(password);
  };

  return (
    <main className="min-h-screen bg-[#070E1D] text-[#FAF6F0] pt-24">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!authed ? (
          <form
            onSubmit={handleLogin}
            className="max-w-md mx-auto bg-[#112240] border border-[#C59B4B]/40 p-8 rounded-sm space-y-5 shadow-2xl"
          >
            <div className="flex items-center gap-2.5 text-[#C59B4B]">
              <Lock className="w-5 h-5" />
              <h1 className="font-serif text-2xl font-semibold">
                Owner Admin Panel
              </h1>
            </div>
            {error && <p className="text-xs text-red-400">{error}</p>}
            <input
              type="password"
              required
              placeholder="Enter Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-[#070E1D] border border-[#C59B4B]/30 rounded-sm text-sm"
            />
            <button
              type="submit"
              className="w-full py-3 bg-[#C59B4B] text-[#070E1D] text-xs uppercase tracking-widest font-semibold rounded-sm"
            >
              Sign In
            </button>
          </form>
        ) : (
          <div className="space-y-12">
            <div>
              <h2 className="font-serif text-3xl font-semibold flex items-center gap-2 mb-4">
                <Calendar className="w-6 h-6 text-[#C59B4B]" />
                Table Reservations ({reservations.length})
              </h2>
              <div className="overflow-x-auto bg-[#112240] border border-[#C59B4B]/30 rounded-sm">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-[#C59B4B]/30 text-[#C59B4B] uppercase text-xs">
                    <tr>
                      <th className="p-3">Ref</th>
                      <th className="p-3">Name</th>
                      <th className="p-3">Contact</th>
                      <th className="p-3">Guests</th>
                      <th className="p-3">Date &amp; Time</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {reservations.map((r) => (
                      <tr key={r.id}>
                        <td className="p-3 font-mono text-xs">{r.reference_id}</td>
                        <td className="p-3 font-semibold">{r.name}</td>
                        <td className="p-3 text-xs">
                          {r.email}
                          <br />
                          {r.phone}
                        </td>
                        <td className="p-3">{r.guests}</td>
                        <td className="p-3">
                          {r.date} · {r.time}
                        </td>
                        <td className="p-3 uppercase text-xs text-[#C59B4B]">
                          {r.status}
                        </td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleStatusChange(r.id, "confirmed")}
                              title="Confirm"
                              className="p-1.5 rounded bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white transition-colors"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleStatusChange(r.id, "cancelled")}
                              title="Cancel"
                              className="p-1.5 rounded bg-amber-600/20 hover:bg-amber-600 text-amber-300 hover:text-white transition-colors"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDelete(r.id)}
                              title="Delete"
                              className="p-1.5 rounded bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-3xl font-semibold flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-[#C59B4B]" />
                Hall &amp; Wedding Inquiries ({events.length})
              </h2>
              <div className="overflow-x-auto bg-[#112240] border border-[#C59B4B]/30 rounded-sm">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-[#C59B4B]/30 text-[#C59B4B] uppercase text-xs">
                    <tr>
                      <th className="p-3">Ref</th>
                      <th className="p-3">Name</th>
                      <th className="p-3">Event</th>
                      <th className="p-3">Guests</th>
                      <th className="p-3">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {events.map((ev) => (
                      <tr key={ev.id}>
                        <td className="p-3 font-mono text-xs">{ev.reference_id}</td>
                        <td className="p-3 font-semibold">{ev.full_name}</td>
                        <td className="p-3">{ev.event_type}</td>
                        <td className="p-3">{ev.guests}</td>
                        <td className="p-3">{ev.preferred_date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
      <Footer />
    </main>
  );
}
