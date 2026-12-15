import Navbar from "@/components/Navbar";
import InteractiveBookMenu from "@/components/InteractiveBookMenu";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-[#0B162C] pt-20">
      <Navbar />
      <InteractiveBookMenu />
      <Footer />
      <FloatingActions />
    </main>
  );
}
