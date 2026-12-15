import Navbar from "@/components/Navbar";
import StorySection from "@/components/StorySection";
import GalleryAndChef from "@/components/GalleryAndChef";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";

export default function StoryPage() {
  return (
    <main className="min-h-screen bg-[#FAF6F0] pt-20">
      <Navbar />
      <StorySection />
      <GalleryAndChef />
      <Footer />
      <FloatingActions />
    </main>
  );
}
