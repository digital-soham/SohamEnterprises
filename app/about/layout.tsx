import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Essential Oils Supplier Mumbai | Soham Enterprises",
  description: "Established in 2014 in Kalbadevi, Mumbai, Soham Enterprises is a wholesale supplier of essential oils, carrier oils, and fragrance raw materials.",
  keywords: [
    "About Soham Enterprises",
    "Essential Oil Supplier Mumbai",
    "Essential Oil Supplier Kalbadevi",
    "Bulk Essential Oil Company India",
    "Botanical Extracts Supplier"
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Soham Enterprises | Pure Essential Oils Supplier Mumbai",
    description: "Discover the Kalbadevi, Mumbai roots and wholesale supply model of Soham Enterprises, supplying essential oils since 2014.",
    url: "/about",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "About Soham Enterprises",
      },
    ],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://soham-enterprises.vercel.app";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": baseUrl
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "About Us",
        "item": `${baseUrl}/about`
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
