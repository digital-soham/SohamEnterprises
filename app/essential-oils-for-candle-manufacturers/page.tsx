import type { Metadata } from "next";
import { B2BLandingPage } from "@/components/seo/B2BLandingPage";

export const metadata: Metadata = {
  title: "Essential Oils for Candle Makers",
  description:
    "Wholesale essential oils & fragrance raw materials for candle makers from Soham Enterprises, Mumbai. Compare oils and request bulk quotes.",
  alternates: {
    canonical: "/essential-oils-for-candle-manufacturers",
  },
  openGraph: {
    title: "Essential Oils for Candle Manufacturers | Soham Enterprises",
    description:
      "B2B supply of essential oils and fragrance raw materials for scented candle manufacturers. Enquire for samples and bulk pricing.",
    url: "/essential-oils-for-candle-manufacturers",
    type: "website",
  },
};

export default function CandleManufacturersPage() {
  return (
    <B2BLandingPage
      eyebrow="Industry Supply • Candle Manufacturing"
      h1="Essential Oils for Candle Manufacturers"
      intro="Soham Enterprises supplies essential oils and fragrance raw materials from Kalbadevi, Mumbai for scented candle studios, private-label brands, and commercial candle manufacturers. Explore selection considerations and enquire for bulk supply."
      canonicalPath="/essential-oils-for-candle-manufacturers"
      breadcrumbLabel="Essential Oils for Candle Manufacturers"
      overviewHeading="Fragrance Selection for Candle Makers"
      overviewParagraphs={[
        "Selecting the right aromatic raw material for candles depends on your wax base (soy, paraffin, beeswax, or blends), pour temperature, wick sizing, and target price point. Cold throw, hot throw, and clean burning all need to be tested in your actual wax system.",
        "Soham Enterprises supplies both natural essential oils and fragrance raw materials from Mumbai. Whether you are formulating botanical aromatherapy candles or high-throw commercial collections, you can request trial quantities before placing bulk orders.",
      ]}
      keySpecs={[
        { label: "Target Buyers", value: "Candle Studios & Manufacturers" },
        { label: "Supply Scope", value: "Essential Oils & Fragrance Materials" },
        { label: "Supply Base", value: "Kalbadevi, Mumbai 400002" },
        { label: "Order Formats", value: "Trial Packs & Bulk Supply" },
        { label: "Enquiry Channels", value: "WhatsApp, Phone & Email" },
      ]}
      sections={[
        {
          heading: "Essential Oils vs. Fragrance Oils in Candles",
          paragraphs: [
            "Understanding the difference between essential oils and fragrance oils helps candle makers choose the right raw material for each product line:",
          ],
          bullets: [
            "Essential oils are plant-derived aromatic oils prized for natural positioning and botanical aroma profiles, though some lighter notes can behave differently at high wax temperatures.",
            "Fragrance oils are formulated aromatic blends engineered for consistent scent throw, broader creative scent profiles (such as gourmand or complex blends), and cost predictability at scale.",
            "Many candle manufacturers use pure essential oils for wellness/aromatherapy lines and fragrance oils for decorative or high-throw retail collections.",
          ],
        },
        {
          heading: "Suitability & Testing Considerations",
          paragraphs: [
            "Every wax and wick combination interacts differently with aromatic oils. Before scaling a new SKU, we recommend testing small quantities for pour temperature compatibility, curing behaviour, and burn performance.",
            "Share your candle wax type and target order volume when you contact us so our team can confirm suitable options and current bulk pricing.",
          ],
          bullets: [
            "Verify cold throw and hot throw after full cure",
            "Check oil load compatibility with your specific wax",
            "Request trial quantities alongside bulk quotations",
          ],
        },
      ]}
      productHighlights={{
        heading: "Selected Essential Oils We Supply for Candles",
        intro:
          "These essential oils from our catalogue are commonly evaluated by candle makers for natural and botanical scent profiles:",
        items: [
          {
            name: "Lemongrass Oil",
            slug: "lemongrass-oil",
            note: "Bright, fresh citrus-herbaceous aroma well suited to clean, energizing home candles.",
          },
          {
            name: "Lavender Oil",
            slug: "lavender-oil",
            note: "Popular calming floral note for relaxation and evening candle collections.",
          },
          {
            name: "Peppermint Oil",
            slug: "peppermint-oil",
            note: "Crisp, cooling mint character often blended with eucalyptus or citrus notes.",
          },
          {
            name: "Eucalyptus Oil",
            slug: "eucalyptus-oil",
            note: "Fresh herbal-camphoraceous note suited to spa and wellness candle lines.",
          },
          {
            name: "Cedar Wood Oil",
            slug: "cedar-wood-oil",
            note: "Warm, woody base note that anchors botanical and forest-inspired blends.",
          },
          {
            name: "Orange Oil",
            slug: "orange-oil",
            note: "Sweet, uplifting citrus top note frequently paired with spice or woody oils.",
          },
        ],
      }}
      orderingSteps={[
        "Share your candle line requirements (essential oils, fragrance oils, or both) and quantities.",
        "Confirm current availability, pack sizes, and quotation terms.",
        "Test trial quantities in your wax and wick system.",
        "Confirm bulk supply with dispatch from our Kalbadevi, Mumbai office.",
      ]}
      faqs={[
        {
          question: "Should I use essential oils or fragrance oils for my candles?",
          answer:
            "It depends on your brand positioning and scent throw goals. Essential oils suit natural and aromatherapy-positioned candles, while fragrance oils are often chosen for stronger hot throw and broader scent variety.",
        },
        {
          question: "Can I order small quantities for wax burn testing first?",
          answer:
            "Yes. Let us know which oils you are testing and we will share available trial pack options before you commit to bulk.",
        },
        {
          question: "Do you supply candle manufacturers outside Mumbai?",
          answer:
            "Yes. We supply buyers in Mumbai, Thane, and Navi Mumbai as well as candle makers across India.",
        },
      ]}
      relatedLinks={[
        { label: "How to Start a Candle Business in India", href: "/blog/how-to-start-candle-making-business-india" },
        { label: "Lemongrass Essential Oil Supplier", href: "/lemongrass-essential-oil-supplier" },
        { label: "Peppermint Essential Oil Supplier", href: "/peppermint-essential-oil-supplier" },
        { label: "Essential Oils for Soap Manufacturers", href: "/essential-oils-for-soap-manufacturers" },
        { label: "Browse All Products", href: "/products" },
        { label: "Mumbai Essential Oil Supplier", href: "/essential-oil-supplier-mumbai" },
      ]}
      whatsappPrefill="Hello Soham Enterprises, I make candles and would like a bulk quote for essential oils / fragrance materials."
    />
  );
}
