import Navbar from "@/components/Navbar";
import ReservationSection from "@/components/ReservationSection";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export default function ReservationsPage() {
  return (
    <main className="min-h-screen bg-[#FAF6F0] pt-20">
      <Navbar />
      <ReservationSection />
      <Footer />
      <FloatingActions />
    </main>
  );
}
