import { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Benefits } from "@/components/home/Benefits";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Contact } from "@/components/home/Contact";
import { LocationHub } from "@/components/home/LocationHub";
import { PurityGuides } from "@/components/home/PurityGuides";
import { LocalBusinessJsonLd } from "next-seo";

export const metadata: Metadata = {
  title: "Essential Oil Supplier in Mumbai | Soham Enterprises",
  description: "Soham Enterprises supplies essential oils, carrier oils and fragrance raw materials from Kalbadevi, Mumbai. Contact us for product details and bulk supply enquiries.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Essential Oil Supplier in Mumbai | Soham Enterprises",
    description: "Soham Enterprises supplies essential oils, carrier oils and fragrance raw materials from Kalbadevi, Mumbai. Contact us for product details and bulk supply enquiries.",
    url: "/",
    type: "website",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Soham Enterprises Mumbai - Essential Oils Wholesale",
      },
    ],
  },
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <LocalBusinessJsonLd
        type="Store"
        name="Soham Enterprises"
        description="Wholesale supplier of essential oils, carrier oils, and fragrance raw materials based in Kalbadevi, Mumbai."
        url="https://soham-enterprises.vercel.app"
        telephone="+919930996570"
        address={{
          streetAddress: '20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi',
          addressLocality: 'Mumbai',
          addressRegion: 'Maharashtra',
          postalCode: '400002',
          addressCountry: 'IN',
        }}
        geo={{
          latitude: 18.948604,
          longitude: 72.828613,
        }}
        image={[
          'https://soham-enterprises.vercel.app/logo.png',
          'https://soham-enterprises.vercel.app/hero-bg.png'
        ]}
      />
      <Hero />
      <FeaturedProducts />
      <Benefits />
      <LocationHub />
      <PurityGuides />
      <Contact />
    </main>
  );
}
