import type { Metadata } from "next";
import { B2BLandingPage } from "@/components/seo/B2BLandingPage";

export const metadata: Metadata = {
  title: "Peppermint Essential Oil Supplier in Mumbai | Soham Enterprises",
  description:
    "Wholesale supply of Peppermint Essential Oil from Soham Enterprises, Kalbadevi, Mumbai. Enquire for bulk pricing, packaging options, supply terms, and documentation.",
  alternates: {
    canonical: "/peppermint-essential-oil-supplier",
  },
  openGraph: {
    title: "Peppermint Essential Oil Supplier in Mumbai | Soham Enterprises",
    description:
      "B2B supplier of Peppermint Essential Oil in Mumbai. Request samples, bulk pack options, and trade quotations from Soham Enterprises.",
    url: "/peppermint-essential-oil-supplier",
    type: "website",
  },
};

export default function PeppermintSupplierPage() {
  return (
    <B2BLandingPage
      eyebrow="B2B Product Supply • Mumbai"
      h1="Peppermint Essential Oil Supplier in Mumbai"
      intro="Soham Enterprises supplies Peppermint Oil for cosmetic formulators, personal-care brands, balm and oral-care makers, and fragrance buyers. Contact our Kalbadevi, Mumbai team for current stock, packaging options, and bulk quotations."
      canonicalPath="/peppermint-essential-oil-supplier"
      breadcrumbLabel="Peppermint Essential Oil Supplier"
      overviewHeading="Product Overview & Trade Supply"
      overviewParagraphs={[
        "Peppermint Oil is valued for its cool, crisp, minty aroma and refreshing topical feel. It is a core raw material across personal care, foot care, balms, soaps, oral-care formulations, and aromatic blends.",
        "Operating from Kalbadevi, Mumbai since 2014, Soham Enterprises supplies Peppermint Oil for both formulation trials and recurring wholesale orders. We provide clear quotation terms, packaging details, and available lot documentation on request.",
      ]}
      keySpecs={[
        { label: "Product", value: "Peppermint Essential Oil" },
        { label: "Business Role", value: "Wholesale & Trade Supplier" },
        { label: "Location", value: "Kalbadevi, Mumbai 400002" },
        { label: "Order Types", value: "Trial & Bulk Commercial Supply" },
        { label: "Documentation", value: "Shared on request where available" },
      ]}
      sections={[
        {
          heading: "Common Commercial Applications",
          paragraphs: [
            "Trade buyers and contract formulators source Peppermint Oil for a variety of functional and aromatic products:",
          ],
          bullets: [
            "Cooling balms, rubs, and topical personal-care blends",
            "Refreshing soaps, body washes, and scalp-care products",
            "Oral-care and mint fragrance formulations",
            "Spa diffusions and invigorating room-care blends",
          ],
        },
        {
          heading: "Packaging, Supply Terms & Documentation",
          paragraphs: [
            "Packaging options and minimum order quantities depend on your batch size and delivery location. We confirm current container sizes, pricing tiers, and dispatch arrangements directly on enquiry.",
            "Before confirming a bulk order, buyers can request sample quantities and ask for available product documentation so your team can verify suitability for your specific formulation.",
          ],
          bullets: [
            "Sample-to-bulk supply continuity",
            "Transparent pricing and dispatch terms on quotation",
            "Direct support via WhatsApp, phone, or email",
          ],
        },
      ]}
      orderingSteps={[
        "Tell us your required volume and whether you need a trial pack or bulk supply.",
        "Confirm packaging options, current pricing, and available documentation.",
        "Approve the quotation and share your GST / delivery details.",
        "Receive dispatch details from our Mumbai office or arrange local pickup.",
      ]}
      faqs={[
        {
          question: "How do I get wholesale pricing for Peppermint Essential Oil?",
          answer:
            "Message us on WhatsApp at +91 99302 82855 or call +91 99309 96570 with your quantity requirement and delivery location for an up-to-date quotation.",
        },
        {
          question: "Can I evaluate a sample before placing a bulk order?",
          answer:
            "Yes. Let us know you are testing Peppermint Oil for your formulation and we will confirm available trial pack options.",
        },
        {
          question: "Do you supply buyers outside Mumbai?",
          answer:
            "Yes. Alongside local Mumbai, Thane, and Navi Mumbai buyers, we supply trade customers across India via standard transport and courier partners.",
        },
      ]}
      relatedLinks={[
        { label: "Peppermint Oil Product Page", href: "/products/peppermint-oil" },
        { label: "Lemongrass Essential Oil Supplier", href: "/lemongrass-essential-oil-supplier" },
        { label: "Essential Oils for Soap Manufacturers", href: "/essential-oils-for-soap-manufacturers" },
        { label: "Essential Oils for Candle Manufacturers", href: "/essential-oils-for-candle-manufacturers" },
        { label: "Thane Essential Oil Supplier", href: "/essential-oil-supplier-thane" },
      ]}
      whatsappPrefill="Hello Soham Enterprises, I would like a bulk/sample quote for Peppermint Essential Oil."
    />
  );
}
