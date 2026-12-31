import type { Metadata } from "next";
import HeroSection from "@/components/home/hero-section";
import AboutSection from "@/components/home/about-section";
import ServicesSection from "@/components/home/services-section";
import FaqSection from "@/components/home/faq-section";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SITE_DESCRIPTION,
  serializeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: DEFAULT_TITLE,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1264,
        height: 848,
        alt: "Clockwork Trails SPORTident and SiTiming race timing in Nepal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How does Clockwork Trails' SPORTident & SiTiming system work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Each participant carries an electronic SPORTident chip (SI-Card) or contactless AIR+ card. Whenever they pass or punch at a start, checkpoint, or finish station, the timestamp is stored on the chip and downloaded instantly into SiTiming at the finish line for verified stage and overall results.",
      },
    },
    {
      "@type": "Question",
      name: "What types of events do you time in Nepal?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "With 3+ years in the field and 15+ events under our belt, we time trail running races, mountain and fell runs, MTB gravity and lapped enduro, orienteering, and multi-stage endurance events across Nepal.",
      },
    },
    {
      "@type": "Question",
      name: "Does your chip timing work in remote Himalayan trails and bad weather?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. SPORTident control stations are compact, weatherproof, and battery-powered, allowing reliable split and finish timing across high-altitude passes, forested singletracks, and remote valleys without needing grid power or constant internet.",
      },
    },
    {
      "@type": "Question",
      name: "How fast are race results and split times available?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Results are calculated immediately when a rider or runner downloads their SI-Card at the finish station. SiTiming verifies all required checkpoints, computes stage and split times, and pushes live standings straight away.",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide timing chips, stations, and an on-site crew?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Clockwork Trails provides SI-Cards, control stations, start/finish setups, participant category configuration in SiTiming, and a dedicated technical timing team on the ground for your event.",
      },
    },
    {
      "@type": "Question",
      name: "How early should event organizers book Clockwork Trails?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We recommend contacting us at least 3 to 4 weeks ahead of race day so we can coordinate course checkpoints, prepare the required number of SI-Cards, and finalize your timing plan.",
      },
    },
  ],
};

export default function Home() {
  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd) }}
      />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <FaqSection />
    </main>
  );
}
