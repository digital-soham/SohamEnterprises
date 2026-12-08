import type { Metadata } from "next";
import { B2BLandingPage } from "@/components/seo/B2BLandingPage";

export const metadata: Metadata = {
  title: "Lemongrass Essential Oil Supplier in Mumbai | Soham Enterprises",
  description:
    "Soham Enterprises supplies Lemongrass Essential Oil in bulk and sample quantities from Kalbadevi, Mumbai. Contact us for pack sizes, batch documentation, and B2B pricing.",
  alternates: {
    canonical: "/lemongrass-essential-oil-supplier",
  },
  openGraph: {
    title: "Lemongrass Essential Oil Supplier in Mumbai | Soham Enterprises",
    description:
      "Bulk and trade supply of Lemongrass Essential Oil from Soham Enterprises, Kalbadevi, Mumbai. Request product details and quotations.",
    url: "/lemongrass-essential-oil-supplier",
    type: "website",
  },
};

export default function LemongrassSupplierPage() {
  return (
    <B2BLandingPage
      eyebrow="B2B Product Supply • Mumbai"
      h1="Lemongrass Essential Oil Supplier in Mumbai"
      intro="Soham Enterprises supplies Lemongrass Oil from Kalbadevi, Mumbai for commercial formulators, soap and candle makers, personal care brands, and fragrance buyers across India. Reach out for current availability, pack options, and trade quotations."
      canonicalPath="/lemongrass-essential-oil-supplier"
      breadcrumbLabel="Lemongrass Essential Oil Supplier"
      overviewHeading="Product Overview & Sourcing"
      overviewParagraphs={[
        "Lemongrass Oil is a crisp, herbaceous citrus-scented essential oil widely used across personal care, home care, aromatherapy, and fragrance blending. Its fresh profile makes it a practical staple for both standalone formulations and functional blends.",
        "As a wholesale supplier based in Kalbadevi, Mumbai since 2014, Soham Enterprises supplies Lemongrass Oil in sample and bulk quantities. We share batch details, available documentation, and current dispatch timelines directly when you submit an enquiry.",
      ]}
      keySpecs={[
        { label: "Product", value: "Lemongrass Essential Oil" },
        { label: "Business Role", value: "Wholesale & Trade Supplier" },
        { label: "Location", value: "Kalbadevi, Mumbai 400002" },
        { label: "Order Types", value: "Sample & Bulk Enquiries" },
        { label: "Documentation", value: "Shared on request where available" },
      ]}
      sections={[
        {
          heading: "Typical Buyer Applications",
          paragraphs: [
            "Buyers source Lemongrass Oil from us for a wide range of commercial and small-batch manufacturing applications:",
          ],
          bullets: [
            "Cold-process, melt-and-pour, and liquid soaps",
            "Scented candles, room sprays, and reed diffusers",
            "Personal care, hair care, and spa massage blends",
            "Deodorizing home-care and surface-care formulations",
          ],
        },
        {
          heading: "Pack Sizes & Documentation",
          paragraphs: [
            "We support both initial formulation trials and ongoing commercial restocking. Available pack sizes and container formats are confirmed at the time of quotation based on your order volume.",
            "If your team requires product specifications, batch details, or standard trade documentation before placing a bulk order, let us know during your enquiry so we can share what is available for the current lot.",
          ],
          bullets: [
            "Trial quantities for formulation testing",
            "Bulk wholesale supply for recurring production",
            "Direct quotation via WhatsApp, phone, or email",
          ],
        },
      ]}
      orderingSteps={[
        "Share your required quantity (trial or bulk) and intended application.",
        "Confirm current availability, pack size options, and documentation.",
        "Receive a formal quotation and dispatch timeline from our Kalbadevi office.",
        "Confirm your order for Mumbai pickup, local delivery, or pan-India transport.",
      ]}
      faqs={[
        {
          question: "How can I request a bulk quote for Lemongrass Essential Oil?",
          answer:
            "You can message us on WhatsApp at +91 99302 82855, call +91 99309 96570, or email sohamessentialoilsofficial@gmail.com with your required quantity and city.",
        },
        {
          question: "Can I order a smaller quantity to test in my formulation first?",
          answer:
            "Yes. Let our team know you are evaluating Lemongrass Oil for a soap, candle, or cosmetic batch and we will share available trial pack options.",
        },
        {
          question: "Where is Soham Enterprises located?",
          answer:
            "Our office is at 20/24 Old Hanuman Lane, 2nd Floor, Kalbadevi, Mumbai 400002. You can also view our full product listing on the Lemongrass Oil product page.",
        },
      ]}
      relatedLinks={[
        { label: "Lemongrass Oil Product Page", href: "/products/lemongrass-oil" },
        { label: "Peppermint Essential Oil Supplier", href: "/peppermint-essential-oil-supplier" },
        { label: "Essential Oils for Soap Manufacturers", href: "/essential-oils-for-soap-manufacturers" },
        { label: "Essential Oils for Candle Manufacturers", href: "/essential-oils-for-candle-manufacturers" },
        { label: "Mumbai Essential Oil Supplier", href: "/essential-oil-supplier-mumbai" },
      ]}
      whatsappPrefill="Hello Soham Enterprises, I would like a bulk/sample quote for Lemongrass Essential Oil."
    />
  );
}
