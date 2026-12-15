import Navbar from "@/components/Navbar";
import WeddingEventsSection from "@/components/WeddingEventsSection";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export default function WeddingsPage() {
  return (
    <main className="min-h-screen bg-[#0B162C] pt-20">
      <Navbar />
      <WeddingEventsSection />
      <Footer />
      <FloatingActions />
    </main>
  );
}
