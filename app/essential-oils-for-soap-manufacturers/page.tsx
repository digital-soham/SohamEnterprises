import type { Metadata } from "next";
import { B2BLandingPage } from "@/components/seo/B2BLandingPage";

export const metadata: Metadata = {
  title: "Essential Oils for Soap Makers",
  description:
    "Bulk essential oils & carrier oils for soap manufacturers from Soham Enterprises, Mumbai. Explore suitable oils, COA docs & B2B enquiries.",
  alternates: {
    canonical: "/essential-oils-for-soap-manufacturers",
  },
  openGraph: {
    title: "Essential Oils for Soap Manufacturers | Soham Enterprises",
    description:
      "Wholesale raw material supply for cold-process, melt-and-pour, and liquid soap makers. Enquire for bulk essential oils and carrier oils.",
    url: "/essential-oils-for-soap-manufacturers",
    type: "website",
  },
};

export default function SoapManufacturersPage() {
  return (
    <B2BLandingPage
      eyebrow="Industry Supply • Soap Manufacturing"
      h1="Essential Oils for Soap Manufacturers"
      intro="Soham Enterprises supplies essential oils and carrier oils to cold-process, melt-and-pour, and liquid soap makers from Kalbadevi, Mumbai. Explore how soap formulators evaluate oils and enquire for bulk supply."
      canonicalPath="/essential-oils-for-soap-manufacturers"
      breadcrumbLabel="Essential Oils for Soap Manufacturers"
      overviewHeading="Sourcing Oils for Soap Production"
      overviewParagraphs={[
        "Soap manufacturers need raw materials that perform reliably across saponification, curing, and shelf storage. Fragrance retention, batch-to-batch aroma consistency, and predictable pricing are central when moving from test bars to commercial production.",
        "As a wholesale supplier in Mumbai, Soham Enterprises works with artisan soap brands, contract manufacturers, and personal-care businesses. You can request small quantities for test batches before scaling up to bulk commercial orders.",
      ]}
      keySpecs={[
        { label: "Target Buyers", value: "Soap Brands & Contract Makers" },
        { label: "Processes Supported", value: "Cold-Process, Melt & Pour, Liquid" },
        { label: "Supply Base", value: "Kalbadevi, Mumbai 400002" },
        { label: "Order Formats", value: "Trial Packs & Bulk Supply" },
        { label: "Documentation", value: "Available on request per product" },
      ]}
      sections={[
        {
          heading: "How Soap Buyers Evaluate Essential Oils",
          paragraphs: [
            "Before committing to bulk quantities, soap formulators typically test how an oil behaves in their specific base:",
          ],
          bullets: [
            "Aroma stability after saponification and curing",
            "Compatibility with base oils, butters, and melt-and-pour bases",
            "Consistency across repeat batches for signature SKUs",
            "Clear unit economics for retail and private-label margins",
          ],
        },
        {
          heading: "Documentation & Bulk Enquiry Process",
          paragraphs: [
            "We encourage soap makers to run a small-batch trial first. When you enquire, let us know your soap process (cold-process, hot-process, melt-and-pour, or liquid) and target monthly volume.",
            "Our team will confirm current product availability, available pack sizes, and any standard product documentation available for the batch.",
          ],
          bullets: [
            "Direct B2B quotations without middlemen",
            "Mixed-oil orders for multi-variant soap lines",
            "Dispatch across Mumbai, Thane, Navi Mumbai, and pan-India",
          ],
        },
      ]}
      productHighlights={{
        heading: "Suitable Oils We Supply for Soap Making",
        intro:
          "Below are selected essential oils and carrier oils from our catalogue commonly used in soap formulations. Click any product to view its details:",
        items: [
          {
            name: "Lemongrass Oil",
            slug: "lemongrass-oil",
            note: "Fresh, citrus-herbaceous profile popular in deodorizing and herbal bar soaps.",
          },
          {
            name: "Peppermint Oil",
            slug: "peppermint-oil",
            note: "Crisp, cooling mint aroma suited to refreshing body bars and foot soaps.",
          },
          {
            name: "Lavender Oil",
            slug: "lavender-oil",
            note: "Classic floral-herbaceous note widely used in calming bath and facial soaps.",
          },
          {
            name: "Eucalyptus Oil",
            slug: "eucalyptus-oil",
            note: "Clean, camphoraceous scent suited to invigorating shower and herbal soaps.",
          },
          {
            name: "Neem Oil",
            slug: "neem-oil",
            note: "Traditional Ayurvedic oil frequently formulated into herbal and clarifying soaps.",
          },
          {
            name: "Olive Oil",
            slug: "olive-oil",
            note: "Moisturizing carrier oil used as a conditioning base in cold-process soap bars.",
          },
        ],
      }}
      orderingSteps={[
        "Send us your list of required oils and estimated trial or bulk quantities.",
        "Confirm pricing, pack sizes, and available batch documentation.",
        "Test trial quantities in your soap base to verify scent throw and cure stability.",
        "Place your commercial bulk order with scheduled dispatch from Mumbai.",
      ]}
      faqs={[
        {
          question: "Can I order multiple essential oils together for a soap product line?",
          answer:
            "Yes. Many soap makers combine several essential oils and carrier oils in a single enquiry. Share your list on WhatsApp or email for a combined quotation.",
        },
        {
          question: "Do you supply both trial quantities and bulk packs?",
          answer:
            "Yes. We support small trial packs for R&D and curing tests as well as bulk supply for ongoing production.",
        },
        {
          question: "How do I enquire about documentation for soap compliance?",
          answer:
            "Mention the specific documents your team needs when requesting a quote, and we will confirm what is available for the products in your order.",
        },
      ]}
      relatedLinks={[
        { label: "How to Start a Soap Business in India", href: "/blog/how-to-start-soap-making-business-india" },
        { label: "Lemongrass Essential Oil Supplier", href: "/lemongrass-essential-oil-supplier" },
        { label: "Peppermint Essential Oil Supplier", href: "/peppermint-essential-oil-supplier" },
        { label: "Essential Oils for Candle Manufacturers", href: "/essential-oils-for-candle-manufacturers" },
        { label: "Browse All Products", href: "/products" },
        { label: "Navi Mumbai Essential Oil Supplier", href: "/essential-oil-supplier-navi-mumbai" },
      ]}
      whatsappPrefill="Hello Soham Enterprises, I manufacture soaps and would like a bulk quote for essential oils."
    />
  );
}
