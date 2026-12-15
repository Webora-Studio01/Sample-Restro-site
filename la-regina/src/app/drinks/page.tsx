import Navbar from "@/components/Navbar";
import InteractiveDrinksBook from "@/components/InteractiveDrinksBook";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export default function DrinksPage() {
  return (
    <main className="min-h-screen bg-[#0B162C] pt-20">
      <Navbar />
      <InteractiveDrinksBook />
      <Footer />
      <FloatingActions />
    </main>
  );
}
