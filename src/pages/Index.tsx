import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CuratorScroll from "@/components/CuratorScroll";
import CategoryGrid from "@/components/CategoryGrid";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <CuratorScroll />
      <CategoryGrid />
      <CtaBanner />
      <Footer />
    </div>
  );
};

export default Index;
