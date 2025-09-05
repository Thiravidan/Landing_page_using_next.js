import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import ProductsSection from "@/components/ProductsSection";
import AboutSection from "@/components/AboutSection";
import MissionSection from "@/components/MissionSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import DebugCart from "@/components/DebugCart";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <ProductsSection />
      <AboutSection />
      <MissionSection />
      <FAQSection />
      <ContactSection />
      <Footer />
      <DebugCart />
    </div>
  );
}
