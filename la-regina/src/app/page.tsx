import Link from "next/link";
import Navbar from "@/components/Navbar";
import CardSphere from "@/components/ui/cue-interactive-card-sphere";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";
import { BookOpen, Wine, Calendar, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070E1D]">
      <Navbar />
      <section className="relative h-screen w-full overflow-hidden">
        <CardSphere theme="dark" className="w-full h-full" />

        {/* Frosted Overlay Controls */}
        <div className="pointer-events-none absolute inset-x-0 bottom-16 sm:bottom-10 z-20 flex flex-col items-center px-4 pr-16 sm:pr-4">
          <p className="text-[11px] uppercase tracking-[0.35em] text-[#C59B4B] mb-3 bg-[#070E1D]/70 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#C59B4B]/30">
            Drag or Scroll Sphere · Double-Click to Toggle Theme
          </p>
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#C59B4B] hover:bg-[#FAF6F0] text-[#070E1D] text-xs uppercase tracking-[0.18em] font-semibold rounded-full shadow-xl transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              3D Food Menu
            </Link>
            <Link
              href="/drinks"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#112240]/85 hover:bg-[#C59B4B] text-[#FAF6F0] hover:text-[#070E1D] text-xs uppercase tracking-[0.18em] font-semibold rounded-full border border-[#C59B4B]/40 backdrop-blur-md shadow-xl transition-colors"
            >
              <Wine className="w-4 h-4" />
              3D Drinks Book
            </Link>
            <Link
              href="/reservations"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#112240]/85 hover:bg-[#C59B4B] text-[#FAF6F0] hover:text-[#070E1D] text-xs uppercase tracking-[0.18em] font-semibold rounded-full border border-[#C59B4B]/40 backdrop-blur-md shadow-xl transition-colors"
            >
              <Calendar className="w-4 h-4" />
              Table
            </Link>
            <Link
              href="/weddings"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#112240]/85 hover:bg-[#C59B4B] text-[#FAF6F0] hover:text-[#070E1D] text-xs uppercase tracking-[0.18em] font-semibold rounded-full border border-[#C59B4B]/40 backdrop-blur-md shadow-xl transition-colors"
            >
              <Sparkles className="w-4 h-4" />
              Hall &amp; Events
            </Link>
          </div>
        </div>
      </section>
      <Footer />
      <FloatingActions />
    </main>
  );
}
