import AboutStageSection from "@/components/about-us/about-stage-section";
import TextContent from "@/components/about-us/text";
import CtaSection from "@/components/about-us/cta-section";

export default function AboutUsPage() {
  return (
    <main className="flex-1">
      <AboutStageSection />
      <TextContent />
      <CtaSection />
    </main>
  );
}
