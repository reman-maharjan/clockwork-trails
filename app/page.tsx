import HeroSection from "@/components/home/hero-section";
import AboutSection from "@/components/home/about-section";
import ServicesSection from "@/components/home/services-section";
import FaqSection from "@/components/home/faq-section";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <FaqSection />
    </main>
  );
}
