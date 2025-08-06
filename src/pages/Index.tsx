import Navbar from "@/components/Navbar"
import HeroFuturisticUltraClean from "@/components/HeroFuturisticUltraClean"
import Features from "@/components/Features"
import Pricing from "@/components/Pricing"
import Testimonials from "@/components/Testimonials"
import FAQ from "@/components/FAQ-dark"
import ContactForm from "@/components/ContactForm-dark"
import Footer from "@/components/Footer"
import HeroFuturistic3D from "@/components/HeroFuturistic3D"
import HeroFuturisticMinimal from "@/components/HeroFuturisticMinimal"
import HeroOptimized from "@/components/HeroOptimized"
import HeroSection from "@/components/HeroSection"
const Index = () => {
  return (
    <div className="min-h-screen relative">
      {/* UI Layer */}
      <Navbar />
      <main className="relative z-10">
        <HeroSection/>
        <Features />
        <Pricing />
        <Testimonials />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
