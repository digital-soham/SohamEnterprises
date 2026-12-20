import { ProductGrid } from "@/components/products/ProductGrid";
import { FragranceAndSampleSection } from "@/components/products/FragranceAndSampleSection";
import { Metadata } from "next";
import { ProductSchema } from "@/components/seo/ProductSchema";
import { PurityGuides } from "@/components/home/PurityGuides";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Essential Oils & Extracts Catalog",
  description: "Browse our wholesale catalog of 80+ pure essential oils, cold-pressed carrier oils, aroma chemicals, and natural extracts from Kalbadevi, Mumbai.",
  alternates: {
    canonical: "/products",
  }
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#fdfcf8] font-sans text-foreground">
      <ProductSchema products={products} />
      <ProductGrid />
      <FragranceAndSampleSection />
      <PurityGuides
        heading="Wholesale Sourcing & Quality Guides"
        subheading="Evaluate GC/MS purity benchmarks, compare cold-pressed carrier oil specs, and plan candle or cold-process soap fragrance loads before ordering."
      />
    </main>
  );
}
