import { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Benefits } from "@/components/home/Benefits";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Contact } from "@/components/home/Contact";
import { LocationHub } from "@/components/home/LocationHub";
import { CustomerReviews } from "@/components/home/CustomerReviews";
import { IndiaSupplySection } from "@/components/home/IndiaSupplySection";
import { PurityGuides } from "@/components/home/PurityGuides";
import { HomepageLinksAndFaq } from "@/components/home/HomepageLinksAndFaq";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Wholesale Essential Oils & Fragrance Raw Materials | Soham Enterprises",
  },
  description:
    "Source essential oils, carrier oils and fragrance raw materials in bulk from Soham Enterprises, Kalbadevi, Mumbai. Request samples and wholesale quotations across India.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Wholesale Essential Oils & Fragrance Raw Materials | Soham Enterprises",
    description:
      "Source essential oils, carrier oils and fragrance raw materials in bulk from Soham Enterprises, Kalbadevi, Mumbai. Request samples and wholesale quotations across India.",
    url: SITE_URL,
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Soham Enterprises - Wholesale Essential Oils & Fragrance Raw Materials",
      },
    ],
  },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <FeaturedProducts />
      <Benefits />
      <HomepageLinksAndFaq />
      <CustomerReviews />
      <LocationHub />
      <IndiaSupplySection />
      <PurityGuides />
      <Contact />
    </main>
  );
}
