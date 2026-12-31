import type { Metadata } from "next";
import ContactSection from "@/components/contact/contact-section";
import { SITE_NAME, getSiteUrl, serializeJsonLd } from "@/lib/seo";

const title = "Contact Us";
const description =
  "Book Clockwork Trails for SPORTident and SiTiming chip timing, SI-Card rentals, checkpoint setup, and live race results for your next event in Nepal.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `${title} | ${SITE_NAME}`,
    description,
    url: "/contact",
    type: "website",
    images: [
      {
        url: "/images/about/sitiming-crew.jpg",
        width: 1200,
        height: 896,
        alt: "Clockwork Trails timing crew testing SPORTident checkpoint stations in Nepal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${SITE_NAME}`,
    description,
    images: ["/images/about/sitiming-crew.jpg"],
  },
};

export default function ContactPage() {
  const siteUrl = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${siteUrl}/contact#webpage`,
        url: `${siteUrl}/contact`,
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
            name: "Contact Us",
            item: `${siteUrl}/contact`,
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
      <ContactSection />
    </main>
  );
}
