import type { Metadata } from "next";
import AboutStageSection from "@/components/about-us/about-stage-section";
import TextContent from "@/components/about-us/text";
import CtaSection from "@/components/about-us/cta-section";
import { SITE_NAME, getSiteUrl, serializeJsonLd } from "@/lib/seo";

const title = "About Us";
const description =
  "Learn about Clockwork Trails — our SPORTident and SiTiming field crew, checkpoint technology, and race timing experience across Nepal's trails.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/about-us",
    type: "website",
    images: [
      {
        url: "/images/about/sitiming-finish.jpg",
        width: 896,
        height: 1200,
        alt: "Trail runners crossing timing mats beneath a Himalayan ridge finish arch",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${SITE_NAME}`,
    description,
    images: ["/images/about/sitiming-finish.jpg"],
  },
};

export default function AboutUsPage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${siteUrl}/about-us#webpage`,
        url: `${siteUrl}/about-us`,
        name: `${title} | ${SITE_NAME}`,
        description,
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About Us",
            item: `${siteUrl}/about-us`,
          },
        ],
      },
    ],
  };

  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <AboutStageSection />
      <TextContent />
      <CtaSection />
    </main>
  );
}
