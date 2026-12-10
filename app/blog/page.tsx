import { Metadata } from "next";
import BlogIndexClient from "./BlogIndexClient";

export const metadata: Metadata = {
  title: "Essential Oil Sourcing Blog",
  description:
    "Guides on GC/MS purity testing, cold-pressed carrier oils, and wholesale essential oil sourcing in Mumbai for cosmetic, soap, and candle brands.",
  keywords: [
    "Essential Oil Sourcing Blog",
    "GC/MS Essential Oil Testing Guide",
    "Cold-Pressed Carrier Oils India",
    "Bulk Essential Oils Candle Soap Guide",
    "Soham Enterprises Mumbai Blog",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Essential Oil Sourcing Blog | Soham Enterprises",
    description:
      "Guides on GC/MS purity testing, cold-pressed carrier oils, and wholesale essential oil sourcing in Mumbai for cosmetic, soap, and candle brands.",
    url: "/blog",
    type: "website",
    images: [
      {
        url: "/images/blog/gc-ms-essential-oil-purity-testing.webp",
        width: 1200,
        height: 630,
        alt: "Soham Enterprises Essential Oil Sourcing & Formulation Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Essential Oil Sourcing Blog | Soham Enterprises",
    description:
      "Guides on GC/MS purity testing, cold-pressed carrier oils, and wholesale essential oil sourcing in Mumbai for cosmetic, soap, and candle brands.",
    images: ["/images/blog/gc-ms-essential-oil-purity-testing.webp"],
  },
};

export default function BlogIndexPage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://soham-enterprises.vercel.app";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${baseUrl}/blog`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogIndexClient />
    </>
  );
}
