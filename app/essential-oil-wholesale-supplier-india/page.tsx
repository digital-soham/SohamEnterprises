import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Phone, Sparkles, Truck } from "lucide-react";
import { getWhatsAppUrl, PHONE_DISPLAY, TEL_HREF } from "@/lib/contact";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sohamenterprises.vercel.app";

export const metadata: Metadata = {
  title: {
    absolute: "Essential Oil Wholesale Supplier India | Soham Enterprises",
  },
  description:
    "Buy bulk essential oils, carrier oils and fragrance oils from Soham Enterprises, Mumbai. Pan-India dispatch, samples and quotes on WhatsApp.",
  alternates: {
    canonical: "/essential-oil-wholesale-supplier-india",
  },
  openGraph: {
    title: "Essential Oil Wholesale Supplier India | Soham Enterprises",
    description:
      "Buy bulk essential oils, carrier oils and fragrance oils from Soham Enterprises, Mumbai. Pan-India dispatch, samples and quotes on WhatsApp.",
    url: `${baseUrl}/essential-oil-wholesale-supplier-india`,
    type: "website",
    images: [
      {
        url: `${baseUrl}/logo.png`,
        width: 1200,
        height: 630,
        alt: "Soham Enterprises — Essential Oil Wholesale Supplier in India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Essential Oil Wholesale Supplier India | Soham Enterprises",
    description:
      "Buy bulk essential oils, carrier oils and fragrance oils from Soham Enterprises, Mumbai. Pan-India dispatch, samples and quotes on WhatsApp.",
    images: [`${baseUrl}/logo.png`],
  },
};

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
      name: "Essential Oil Wholesale Supplier in India",
      item: `${baseUrl}/essential-oil-wholesale-supplier-india`,
    },
  ],
};

const popularOils = [
  { name: "Lavender", href: "/products/lavender-oil" },
  { name: "Peppermint", href: "/products/peppermint-oil" },
  { name: "Tea Tree", href: "/products/tea-tree-oil" },
  { name: "Eucalyptus", href: "/products/eucalyptus-oil" },
  { name: "Lemongrass", href: "/products/lemongrass-oil" },
  { name: "Rosemary", href: "/products/rosemary-oil" },
  { name: "Orange", href: "/products/orange-oil" },
  { name: "Citronella", href: "/products/citronella-oil" },
  { name: "Ajowain", href: "/products/ajowain-oil" },
];

const orderDetails = [
  {
    detail: "Minimum order",
    info: "100 ml to 25 kg drums, depending on customer requirements.",
  },
  {
    detail: "Pack sizes",
    info: "100 ml, 500 ml, 1 kg, 5 kg, and 25 kg drums.",
  },
  {
    detail: "Samples",
    info: "Paid samples available. Sample pricing depends on the type of oil and required quantity.",
  },
  {
    detail: "Documents",
    info: "COA (Certificate of Analysis), GC-MS Reports, and SDS/MSDS (Safety Data Sheets) available on request.",
  },
  {
    detail: "Payment",
    info: "Advance Payment, UPI, and Bank Transfer. GST invoice available.",
  },
  {
    detail: "Delivery in Mumbai",
    info: "Same-day delivery available in Mumbai, subject to order location and delivery feasibility.",
  },
  {
    detail: "Delivery across India",
    info: "Courier and transport services across India depending on customer preference and order requirements. Delivery timelines vary by transport method and destination.",
  },
];

const faqs = [
  {
    q: "Do you supply essential oils across India?",
    a: "Yes. We dispatch from Mumbai to businesses across India via courier and transport services, depending on customer preference and order requirements.",
  },
  {
    q: "What is the minimum order?",
    a: "We supply essential oils in quantities ranging from 100 ml to 25 kg drums, depending on customer requirements.",
  },
  {
    q: "Can I get a sample before a bulk order?",
    a: "Yes, product samples are available on a paid basis. Sample pricing depends on the type of oil and required quantity.",
  },
  {
    q: "Do you provide COA or other documents?",
    a: "Yes. We provide COA (Certificate of Analysis), GC-MS Reports, and SDS/MSDS (Safety Data Sheets) on request.",
  },
  {
    q: "Which industries do you supply?",
    a: "Candle makers, soap manufacturers, cosmetic and skincare brands, spas and salons, and distributors.",
  },
];

export default function IndiaWholesaleSupplierPage() {
  const whatsappUrl = getWhatsAppUrl(
    "Hi Soham Enterprises, I would like a wholesale quote for essential oils / carrier oils (Pan-India supply)."
  );

  return (
    <main className="min-h-screen bg-[#FDFCF8] text-[#1A3C2F] pt-32 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-5xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-500 mb-8"
        >
          <Link href="/" className="hover:text-[#1A3C2F] transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#D4AF37]">India Wholesale Supply</span>
        </nav>

        {/* Hero / Intro */}
        <section className="mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#1A3C2F] text-xs font-bold uppercase tracking-widest mb-4 border border-[#D4AF37]/30">
            <Sparkles size={13} className="text-[#D4AF37]" />
            <span>Since 2014 • Kalbadevi, Mumbai • Pan-India Dispatch</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#1A3C2F] leading-tight mb-6">
            Essential Oil Wholesale Supplier in India
          </h1>

          <p className="text-base md:text-lg text-stone-700 leading-relaxed mb-8 max-w-3xl">
            Soham Enterprises supplies essential oils, carrier oils and fragrance raw materials from
            Kalbadevi, Mumbai, to businesses across India. We have been in the trade since 2014 and
            serve candle makers, soap manufacturers, cosmetic and skincare brands, spas and salons,
            and distributors. Send us the oils and quantities you need on WhatsApp and we will reply
            with a quote.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity shadow-sm"
            >
              <MessageCircle size={16} />
              <span>WhatsApp your requirement</span>
            </a>
            <a
              href={TEL_HREF}
              className="inline-flex items-center gap-2 bg-[#1A3C2F] text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#1A3C2F]/90 transition-colors"
            >
              <Phone size={15} />
              <span>Call us: {PHONE_DISPLAY}</span>
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 border border-[#1A3C2F]/30 text-[#1A3C2F] px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:border-[#1A3C2F] transition-colors"
            >
              <span>Enquiry Form</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* What we supply */}
        <section className="mb-14 bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1A3C2F] mb-5">
            What we supply
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <li>
              <Link
                href="/products/category/essential-oils"
                className="flex items-center justify-between p-4 rounded-xl border border-stone-200 hover:border-[#D4AF37] hover:bg-[#FDFCF8] transition-all group"
              >
                <span className="font-semibold text-[#1A3C2F]">Essential oils</span>
                <ArrowRight size={16} className="text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
              </Link>
            </li>
            <li>
              <Link
                href="/products/category/carrier-oils"
                className="flex items-center justify-between p-4 rounded-xl border border-stone-200 hover:border-[#D4AF37] hover:bg-[#FDFCF8] transition-all group"
              >
                <span className="font-semibold text-[#1A3C2F]">Carrier oils</span>
                <ArrowRight size={16} className="text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
              </Link>
            </li>
            <li>
              <Link
                href="/products/category/aroma-chemicals"
                className="flex items-center justify-between p-4 rounded-xl border border-stone-200 hover:border-[#D4AF37] hover:bg-[#FDFCF8] transition-all group"
              >
                <span className="font-semibold text-[#1A3C2F]">Aroma chemicals</span>
                <ArrowRight size={16} className="text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
              </Link>
            </li>
            <li>
              <Link
                href="/products/category/traditional-extracts"
                className="flex items-center justify-between p-4 rounded-xl border border-stone-200 hover:border-[#D4AF37] hover:bg-[#FDFCF8] transition-all group"
              >
                <span className="font-semibold text-[#1A3C2F]">Natural and traditional extracts</span>
                <ArrowRight size={16} className="text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
              </Link>
            </li>
          </ul>

          <h3 className="text-lg font-serif font-bold text-[#1A3C2F] mb-3">
            Popular oils
          </h3>
          <div className="flex flex-wrap gap-2.5">
            {popularOils.map((oil) => (
              <Link
                key={oil.href}
                href={oil.href}
                className="px-4 py-2 rounded-full bg-[#F5F5F0] text-sm font-medium text-[#1A3C2F] border border-stone-200 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors"
              >
                {oil.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Who we supply */}
        <section className="mb-14">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1A3C2F] mb-4">
            Who we supply
          </h2>
          <p className="text-stone-700 text-base md:text-lg leading-relaxed">
            We supply{" "}
            <Link
              href="/essential-oils-for-candle-manufacturers"
              className="font-semibold text-[#1A3C2F] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]"
            >
              candle makers
            </Link>
            ,{" "}
            <Link
              href="/essential-oils-for-soap-manufacturers"
              className="font-semibold text-[#1A3C2F] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]"
            >
              soap manufacturers
            </Link>
            , cosmetic and skincare brands, spas and salons, and distributors and resellers across
            India.
          </p>
        </section>

        {/* How to order */}
        <section className="mb-14 bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1A3C2F] mb-6">
            How to order
          </h2>
          <ol className="space-y-4">
            <li className="flex items-start gap-3.5 text-stone-700 leading-relaxed">
              <span className="font-bold text-[#D4AF37] min-w-[1.5rem]">1.</span>
              <span>
                Send your oil names, quantities and use (soap, candle, cosmetic, spa) on WhatsApp
                or through the enquiry form.
              </span>
            </li>
            <li className="flex items-start gap-3.5 text-stone-700 leading-relaxed">
              <span className="font-bold text-[#D4AF37] min-w-[1.5rem]">2.</span>
              <span>
                We reply with a quote. Product samples are available on a paid basis depending on
                the type of oil and required quantity.
              </span>
            </li>
            <li className="flex items-start gap-3.5 text-stone-700 leading-relaxed">
              <span className="font-bold text-[#D4AF37] min-w-[1.5rem]">3.</span>
              <span>
                Confirm the order and payment (Advance Payment, UPI, or Bank Transfer). GST invoice
                is provided with your order.
              </span>
            </li>
            <li className="flex items-start gap-3.5 text-stone-700 leading-relaxed">
              <span className="font-bold text-[#D4AF37] min-w-[1.5rem]">4.</span>
              <span>
                We dispatch from Mumbai via courier or transport services depending on customer
                preference and order requirements. Delivery timelines vary by transport method and
                destination.
              </span>
            </li>
          </ol>
        </section>

        {/* Order details table */}
        <section className="mb-14">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1A3C2F] mb-5">
            Order details
          </h2>
          <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
            <table className="w-full text-left border-collapse text-sm md:text-base">
              <thead>
                <tr className="bg-[#1A3C2F] text-white">
                  <th className="py-4 px-5 font-bold w-1/3">Detail</th>
                  <th className="py-4 px-5 font-bold">Information</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {orderDetails.map((row, idx) => (
                  <tr key={row.detail} className={idx % 2 === 1 ? "bg-[#FDFCF8]" : "bg-white"}>
                    <td className="py-4 px-5 font-semibold text-[#1A3C2F] align-top">
                      {row.detail}
                    </td>
                    <td className="py-4 px-5 text-stone-700 leading-relaxed">{row.info}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-14">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1A3C2F] mb-6">
            Frequently asked questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm"
              >
                <h3 className="text-lg font-serif font-bold text-[#1A3C2F] mb-2">{faq.q}</h3>
                <p className="text-stone-700 text-sm md:text-base leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Regional Hubs Cross-Link */}
        <section className="mb-14 bg-[#F5F5F0] border border-stone-200 rounded-2xl p-6 md:p-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
            <MapPin size={14} />
            <span>Regional Supply Hubs</span>
          </div>
          <p className="text-sm text-stone-700 mb-4">
            Looking for local pickup or delivery in the Mumbai Metropolitan Region? Visit our
            regional pages:
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/essential-oil-supplier-mumbai"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A3C2F] bg-white px-4 py-2.5 rounded-lg border border-stone-200 hover:border-[#D4AF37]"
            >
              <span>Mumbai (Kalbadevi)</span>
              <ArrowRight size={13} />
            </Link>
            <Link
              href="/essential-oil-supplier-thane"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A3C2F] bg-white px-4 py-2.5 rounded-lg border border-stone-200 hover:border-[#D4AF37]"
            >
              <span>Thane</span>
              <ArrowRight size={13} />
            </Link>
            <Link
              href="/essential-oil-supplier-navi-mumbai"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A3C2F] bg-white px-4 py-2.5 rounded-lg border border-stone-200 hover:border-[#D4AF37]"
            >
              <span>Navi Mumbai</span>
              <ArrowRight size={13} />
            </Link>
            <Link
              href="/essential-oil-supplier-palghar"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A3C2F] bg-white px-4 py-2.5 rounded-lg border border-stone-200 hover:border-[#D4AF37]"
            >
              <span>Palghar &amp; Tarapur MIDC</span>
              <ArrowRight size={13} />
            </Link>
            <Link
              href="/blog/essential-oil-wholesale-price-india"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1A3C2F] bg-white px-4 py-2.5 rounded-lg border border-stone-200 hover:border-[#D4AF37]"
            >
              <span>Wholesale Price Guide</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="bg-[#1A3C2F] text-white rounded-3xl p-8 md:p-12 shadow-xl">
          <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-3">
            <Truck size={15} />
            <span>Pan-India Wholesale Desk</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold mb-3">
            Ready to place a wholesale or sample enquiry?
          </h2>
          <p className="text-white/75 text-sm md:text-base mb-6 max-w-2xl leading-relaxed">
            Visit our Kalbadevi, Mumbai supply office or send us your required oils and pack sizes
            (100 ml to 25 kg drums) on WhatsApp, phone, or via our enquiry form.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
            >
              <MessageCircle size={16} />
              <span>WhatsApp your requirement</span>
            </a>
            <a
              href={TEL_HREF}
              className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#1A3C2F] px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors"
            >
              <Phone size={15} />
              <span>Call us: {PHONE_DISPLAY}</span>
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-[#1A3C2F] transition-colors"
            >
              <CheckCircle2 size={15} />
              <span>Enquiry Form</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
