import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  MessageSquare,
  Star,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  HelpCircle,
  ArrowRight,
  MapPin,
  Clock,
  ExternalLink,
} from "lucide-react";
import { SITE_URL, BUSINESS_INFO } from "@/lib/site";
import { PHONE_DISPLAY, TEL_HREF, getWhatsAppUrl } from "@/lib/contact";
import { getProductBySlug, getSlug } from "@/lib/products";
import { productSpecs } from "@/lib/productSpecs";

const PAGE_URL = `${SITE_URL}/essential-oil-supplier-mumbai`;

export const metadata: Metadata = {
  title: {
    absolute: "Essential Oil Supplier in Mumbai | Soham Enterprises",
  },
  description:
    "Buy essential oils in bulk from Soham Enterprises, Kalbadevi, Mumbai. Explore available oils, request samples and get wholesale quotations for your business.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Essential Oil Supplier in Mumbai | Soham Enterprises",
    description:
      "Buy essential oils in bulk from Soham Enterprises, Kalbadevi, Mumbai. Explore available oils, request samples and get wholesale quotations for your business.",
    url: PAGE_URL,
    siteName: "Soham Enterprises",
    images: [
      {
        url: "/images/soham-enterprises-essential-oil-supplier-mumbai.webp",
        width: 1200,
        height: 800,
        alt: "Amber glass bottles of pure essential oils at Soham Enterprises in Kalbadevi, Mumbai",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Essential Oil Supplier in Mumbai | Soham Enterprises",
    description:
      "Buy essential oils in bulk from Soham Enterprises, Kalbadevi, Mumbai. Explore available oils, request samples and get wholesale quotations for your business.",
    images: ["/images/soham-enterprises-essential-oil-supplier-mumbai.webp"],
  },
};

const POPULAR_MUMBAI_OILS = [
  { slug: "lavender-oil", applications: "Soaps, Candles, Skincare, Aromatherapy" },
  { slug: "peppermint-oil", applications: "Balms, Oral Care, Soaps, Personal Care" },
  { slug: "eucalyptus-oil", applications: "Diffusers, Balms, Home Care, Spa" },
  { slug: "rosemary-oil", applications: "Hair Oils, Serums, Soaps, Aromatherapy" },
  { slug: "lemongrass-oil", applications: "Soaps, Room Sprays, Floor Cleaners, Spa" },
  { slug: "tea-tree-oil", applications: "Skincare, Acne Care, Hair Care, Soaps" },
  { slug: "citronella-oil", applications: "Candles, Repellent Blends, Soaps" },
  { slug: "orange-oil", applications: "Soaps, Cleaners, Cosmetics, Blends" },
  { slug: "lemon-oil", applications: "Fragrances, Cleaners, Soaps, Diffusers" },
  { slug: "clove-oil-pg", applications: "Oral Care, Balms, Perfumery, Soaps" },
  { slug: "cinnamon-oil", applications: "Candles, Soaps, Fragrance Blends" },
  { slug: "ajowain-oil", applications: "Topical Formulations, Pharma, Aromatherapy" },
];

const MUMBAI_FAQS = [
  {
    q: "Where can I buy essential oils in Mumbai?",
    a: "You can buy essential oils directly from Soham Enterprises at 20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi, Mumbai, Maharashtra 400002, near Princess Street and Zaveri Bazaar.",
  },
  {
    q: "Do you supply essential oils in bulk?",
    a: "Yes. We supply bulk essential oils, carrier oils, and fragrance raw materials for commercial manufacturers, D2C brands, spas, and resellers, alongside smaller trial packs.",
  },
  {
    q: "What is the minimum order quantity?",
    a: "Sample and trial packs start from 100 ml, with regular trade pack sizes in 500 ml, 1 kg, 5 kg carboys, and 25 kg drums depending on the oil.",
  },
  {
    q: "Can I request essential oil samples?",
    a: "Yes. Paid sample packs (starting from 100 ml) are available so you can test aroma strength and formulation stability before placing bulk orders.",
  },
  {
    q: "Do you supply essential oils for soap making?",
    a: "Yes. Cold-process, melt-and-pour, and liquid soap makers source Lavender, Lemongrass, Peppermint, Tea Tree, Orange, and Eucalyptus essential oils as well as carrier oils from us.",
  },
  {
    q: "Do you supply oils for cosmetic manufacturing?",
    a: "Yes. Cosmetic and personal-care formulators source both essential oils and cold-pressed carrier oils (such as Almond, Jojoba, Argan, and Rosehip) from our Kalbadevi office.",
  },
  {
    q: "Can I visit your Kalbadevi store?",
    a: "Yes. Our Kalbadevi office is open Monday to Saturday from 11:30 AM to 6:00 PM (closed Sundays). Calling or messaging on WhatsApp before visiting is recommended for bulk enquiries.",
  },
  {
    q: "Do you deliver essential oils across Mumbai?",
    a: "Yes. We arrange same-day delivery across Mumbai (subject to location and order confirmation) as well as store pickup from Kalbadevi.",
  },
  {
    q: "Are product documents available?",
    a: "COA, GC-MS, and SDS/MSDS product documents are available on request for eligible products and batches during quotation.",
  },
  {
    q: "How can I get the latest wholesale price?",
    a: "Because botanical oil rates change with harvest cycles and order volume, call +91 99309 96570 or message +91 99302 82855 on WhatsApp with your required oil and quantity for a current quotation.",
  },
  {
    q: "What packaging options are available?",
    a: "Standard commercial options include 100 ml, 500 ml, 1 kg, 5 kg carboys, and 25 kg drums.",
  },
  {
    q: "Do you supply outside Mumbai?",
    a: "Yes. We regularly dispatch to Thane, Navi Mumbai, Palghar, Pune, and businesses across India via courier and transport services with GST invoicing.",
  },
];

const mumbaiJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Essential Oil & Fragrance Raw Material Wholesale Supply in Mumbai",
      serviceType: "Wholesale Essential Oil Supply",
      provider: { "@id": `${SITE_URL}/#store` },
      url: PAGE_URL,
      description:
        "Mumbai-based supplier of essential oils, carrier oils, aromatherapy blends, perfume raw materials, and candle fragrance oils for wholesale and trade buyers.",
      areaServed: { "@type": "City", name: "Mumbai" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Essential Oil Supplier in Mumbai",
          item: PAGE_URL,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: MUMBAI_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ],
};

export default function MumbaiLocationPage() {
  const tableRows = POPULAR_MUMBAI_OILS.map((item) => {
    const product = getProductBySlug(item.slug);
    const spec = productSpecs[item.slug];
    if (!product) return null;
    return {
      name: product.name,
      slug: getSlug(product.name),
      botanicalName: spec?.botanicalName || "Shared on enquiry",
      packaging: "100 ml, 500 ml, 1 kg, 5 kg, 25 kg",
      moq: "Samples from 100 ml; bulk on enquiry",
      applications: item.applications,
      whatsappUrl: getWhatsAppUrl(
        `Hi Soham Enterprises, I am in Mumbai and would like a wholesale quote for ${product.name}.`
      ),
    };
  }).filter((row): row is NonNullable<typeof row> => Boolean(row));

  return (
    <main className="min-h-screen bg-[#FDFCF8] text-[#1A3C2F] pt-24 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mumbaiJsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="max-w-6xl mx-auto px-6 py-4 text-xs tracking-wider uppercase text-gray-500"
      >
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[#D4AF37] transition-colors">
              Home
            </Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="text-[#1A3C2F] font-bold" aria-current="page">
            Essential Oil Supplier in Mumbai
          </li>
        </ol>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-4 pb-12">
        <div className="bg-[#1A3C2F] text-[#FDFCF8] rounded-3xl p-8 md:p-14 relative overflow-hidden shadow-2xl border border-[#D4AF37]/30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-6">
              <Sparkles size={14} /> Kalbadevi • Princess Street Fragrance Hub • Est. 2014
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6 text-white">
              Essential Oil Supplier in Mumbai – Wholesale &amp; Bulk Supply
            </h1>

            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-6 font-light">
              Operating from Old Hanuman Lane in Kalbadevi (near Princess Street and Zaveri Bazaar)
              since 2014, Soham Enterprises is a B2B essential oil supplier, carrier oil supplier,
              and fragrance raw materials wholesaler in Mumbai. We supply soap makers, candle
              manufacturers, cosmetic brands, spas, and trade buyers across Mumbai and Maharashtra.
            </p>

            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-8 font-light">
              Visit our Kalbadevi supply office to evaluate aroma profiles in person or request a
              same-day bulk quotation and sample pack directly via phone or WhatsApp.
            </p>

            {/* CTA Block */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1 text-sm text-white/90">
                <p className="font-bold text-[#D4AF37]">
                  Storefront &amp; Direct Wholesale Supply
                </p>
                <p>
                  Call:{" "}
                  <a href={TEL_HREF} className="underline font-bold hover:text-[#D4AF37]">
                    {PHONE_DISPLAY}
                  </a>{" "}
                  | WhatsApp:{" "}
                  <a
                    href={getWhatsAppUrl(
                      "Hi, I am in Mumbai and looking for wholesale essential oils."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-bold text-green-400 hover:text-green-300"
                  >
                    +91 99302 82855
                  </a>
                </p>
                <p className="text-xs text-white/70">
                  Address: {BUSINESS_INFO.address.full}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={TEL_HREF}
                  className="px-5 py-3 rounded-xl bg-white text-[#1A3C2F] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37] hover:text-white transition-all shadow-md flex items-center gap-2"
                >
                  <Phone size={14} /> Call Now
                </a>
                <a
                  href={getWhatsAppUrl(
                    "Hi, I am in Mumbai and looking for wholesale essential oils."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1ebe5d] transition-all shadow-md flex items-center gap-2"
                >
                  <MessageSquare size={14} /> Get Bulk Quotation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Visual Banner */}
      <section className="max-w-6xl mx-auto px-6 py-6">
        <div className="relative h-64 md:h-96 rounded-3xl overflow-hidden shadow-xl border border-stone-200">
          <Image
            src="/images/soham-enterprises-essential-oil-supplier-mumbai.webp"
            alt="Amber glass bottles of pure essential oils at Soham Enterprises in Kalbadevi, Mumbai"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6 md:p-10">
            <p className="text-white text-sm md:text-lg font-serif">
              Essential Oils &amp; Botanical Raw Materials • Kalbadevi, South Mumbai
            </p>
          </div>
        </div>
      </section>

      {/* Popular Essential Oils Available in Mumbai Table */}
      <section className="max-w-6xl mx-auto px-6 py-12" id="popular-oils">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D4AF37]/30 pb-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] block mb-1">
              In-Stock Wholesale Selection
            </span>
            <h2 className="text-2xl md:text-4xl font-serif text-[#1A3C2F]">
              Popular Essential Oils Available in Mumbai
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1A3C2F] hover:text-[#D4AF37]"
          >
            <span>View Full 80+ Oil Catalogue</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="overflow-x-auto bg-white rounded-2xl border border-stone-200 shadow-sm">
          <table className="w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="bg-[#1A3C2F] text-white text-xs uppercase tracking-wider">
                <th className="py-4 px-5 font-bold">Product Name</th>
                <th className="py-4 px-5 font-bold">Botanical Name</th>
                <th className="py-4 px-5 font-bold">Packaging</th>
                <th className="py-4 px-5 font-bold">MOQ</th>
                <th className="py-4 px-5 font-bold">Applications</th>
                <th className="py-4 px-5 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-sm">
              {tableRows.map((row) => (
                <tr key={row.slug} className="hover:bg-stone-50/70 transition-colors">
                  <td className="py-4 px-5 font-semibold text-[#1A3C2F]">
                    <Link
                      href={`/products/${row.slug}`}
                      className="hover:text-[#D4AF37] underline-offset-4 hover:underline"
                    >
                      {row.name}
                    </Link>
                  </td>
                  <td className="py-4 px-5 italic text-stone-600">{row.botanicalName}</td>
                  <td className="py-4 px-5 text-stone-700">{row.packaging}</td>
                  <td className="py-4 px-5 text-stone-700">{row.moq}</td>
                  <td className="py-4 px-5 text-stone-600">{row.applications}</td>
                  <td className="py-4 px-5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        href={`/products/${row.slug}`}
                        className="px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-semibold text-[#1A3C2F] hover:border-[#D4AF37]"
                      >
                        Details
                      </Link>
                      <a
                        href={row.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-[#25D366] text-white text-xs font-semibold hover:opacity-90"
                      >
                        WhatsApp Quote
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Wholesale Pricing & Bulk Ordering Process */}
      <section className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] block mb-2">
                Transparent Quotations
              </span>
              <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F] mb-4">
                Essential Oil Wholesale Pricing in Mumbai
              </h2>
              <p className="text-stone-600 text-sm md:text-base leading-relaxed mb-4">
                Wholesale prices for essential oils, carrier oils, and fragrance raw materials vary
                with botanical origin, seasonal harvest availability, extraction method, order
                volume, and packaging size (from 100 ml trial packs to 25 kg drums).
              </p>
              <p className="text-stone-600 text-sm md:text-base leading-relaxed mb-6">
                Rather than publishing static placeholder rates, we share current trade pricing
                directly on enquiry with GST invoicing.
              </p>
            </div>
            <div>
              <a
                href={getWhatsAppUrl(
                  "Hi Soham Enterprises, please share current wholesale prices for essential oils in Mumbai."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1A3C2F] text-white px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#1A3C2F] transition-colors"
              >
                <MessageSquare size={15} />
                <span>Request Current Price</span>
              </a>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-stone-200 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] block mb-2">
              How It Works
            </span>
            <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F] mb-4">
              Bulk Ordering &amp; Sample Process
            </h2>
            <ol className="space-y-3 text-sm text-stone-700">
              {[
                "Product Selection: Browse our catalogue or share your formulation requirements.",
                "Sample Enquiry: Request paid trial packs (from 100 ml) or visit Kalbadevi to evaluate aroma.",
                "Quantity Confirmation: Confirm pack sizes (100 ml, 500 ml, 1 kg, 5 kg, or 25 kg).",
                "Quotation: Receive current wholesale rates, stock status, and GST invoice details.",
                "Payment: Complete payment via Advance Payment, UPI, or Bank Transfer.",
                "Dispatch: Orders are packed and dispatched from our Kalbadevi supply office.",
                "Delivery: Same-day Mumbai delivery (subject to location) or pickup / pan-India courier.",
              ].map((step, idx) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#1A3C2F] text-[#D4AF37] text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="border-b border-[#D4AF37]/30 pb-4 mb-8">
          <h2 className="text-2xl md:text-4xl font-serif text-[#1A3C2F]">
            Industries We Supply in Mumbai
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: "Soap Manufacturers",
              desc: "Cold-process, melt-and-pour, and liquid soap raw materials.",
              href: "/essential-oils-for-soap-manufacturers",
            },
            {
              title: "Candle Manufacturers",
              desc: "Soy, beeswax, and paraffin candle essential & fragrance oils.",
              href: "/essential-oils-for-candle-manufacturers",
            },
            {
              title: "Cosmetic Manufacturers",
              desc: "Skincare, haircare, and personal-care essential & carrier oils.",
              href: "/essential-oils-for-cosmetic-manufacturers",
            },
            {
              title: "Spas, Salons & Resellers",
              desc: "Aromatherapy, massage carrier oils, and wholesale trade packs.",
              href: "/essential-oils-for-spa-and-salon",
            },
          ].map((ind) => (
            <Link
              key={ind.title}
              href={ind.href}
              className="bg-white p-6 rounded-2xl border border-stone-200 hover:border-[#D4AF37] transition-all shadow-sm group flex flex-col justify-between"
            >
              <div>
                <h3 className="font-serif text-lg font-bold text-[#1A3C2F] group-hover:text-[#D4AF37] mb-2">
                  {ind.title}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed mb-4">{ind.desc}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-[#1A3C2F]">
                Explore Supply <ArrowRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Mumbai Businesses Choose Soham Enterprises */}
      <section className="bg-[#1A3C2F] text-[#FDFCF8] py-16 my-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] text-xs">
              Proven Heritage &amp; Trust
            </span>
            <h2 className="text-3xl md:text-4xl font-serif mt-2 text-white">
              Why Mumbai Businesses Choose Soham Enterprises
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
              <ShieldCheck className="text-[#D4AF37] mb-4" size={28} />
              <h3 className="font-bold text-white text-base mb-2">
                Established Since 2014
              </h3>
              <p className="text-white/70 text-xs leading-relaxed">
                Operating since June 2014 on Old Hanuman Lane, Kalbadevi, right next to the historic
                Princess Street fragrance market.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
              <Star className="text-[#D4AF37] mb-4 fill-[#D4AF37]" size={28} />
              <h3 className="font-bold text-white text-base mb-2">
                Verified Google Reviews
              </h3>
              <p className="text-white/70 text-xs leading-relaxed">
                Trusted by Mumbai business owners, formulators, and individual buyers for oil
                consistency, fair pricing, and responsive guidance.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
              <Sparkles className="text-[#D4AF37] mb-4" size={28} />
              <h3 className="font-bold text-white text-base mb-2">
                Hands-On Product Guidance
              </h3>
              <p className="text-white/70 text-xs leading-relaxed">
                Direct assistance in selecting the right oil or fragrance compound for candles,
                soaps, cosmetics, diffusers, or air fresheners.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
              <Phone className="text-[#D4AF37] mb-4" size={28} />
              <h3 className="font-bold text-white text-base mb-2">
                Direct Ordering via Call or WhatsApp
              </h3>
              <p className="text-white/70 text-xs leading-relaxed">
                Fast quotes, stock checks, and order coordination without intermediary markups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Our Kalbadevi Store */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center bg-white border border-stone-200 rounded-3xl p-8 md:p-10 shadow-sm">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] block mb-2">
              Physical Supply Office
            </span>
            <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F] mb-5">
              Visit Our Kalbadevi, Mumbai Store
            </h2>
            <div className="space-y-4 text-sm text-stone-700">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#1A3C2F]">Address</p>
                  <p>{BUSINESS_INFO.address.full}</p>
                  <p className="text-xs text-stone-500 mt-1">
                    Landmarks: Near K M Chavan Tailor, Princess Street (Shamaldas Gandhi Marg), and
                    Zaveri Bazaar; short walk from Marine Lines and Masjid Bunder stations.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#1A3C2F]">Business Hours</p>
                  <p>{BUSINESS_INFO.hours.display}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#1A3C2F]">Phone &amp; WhatsApp</p>
                  <p>
                    Phone:{" "}
                    <a href={TEL_HREF} className="underline font-semibold">
                      {PHONE_DISPLAY}
                    </a>{" "}
                    • WhatsApp:{" "}
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-semibold"
                    >
                      +91 99302 82855
                    </a>
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#1A3C2F] text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#1A3C2F] transition-colors"
              >
                <span>Get Directions</span>
                <ExternalLink size={14} />
              </a>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 border border-stone-300 text-[#1A3C2F] px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:border-[#D4AF37] transition-colors"
              >
                <span>Browse Catalogue</span>
              </Link>
            </div>
          </div>

          <div className="relative h-80 md:h-96 rounded-2xl overflow-hidden shadow-md border border-stone-200">
            <Image
              src="/images/soham-enterprises-old-hanuman-lane-kalbadevi.webp"
              alt="Soham Enterprises essential oil store on Old Hanuman Lane, Kalbadevi, Mumbai"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Service Coverage Across Mumbai & MMR */}
      <section className="max-w-6xl mx-auto px-6 py-8">
        <div className="bg-stone-50 border border-stone-200 rounded-3xl p-8 md:p-10">
          <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F] mb-4">
            Mumbai Delivery &amp; Regional Service Areas
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
            From our Kalbadevi supply office in South Mumbai (400002), we support walk-in pickups
            and coordinate same-day Mumbai delivery across South Mumbai, Central Suburbs, Western
            Suburbs, and Harbour Line corridors. We also serve neighboring industrial and commercial
            hubs via dedicated regional supply pages:
          </p>
          <div className="flex flex-wrap gap-4 pt-4 border-t border-stone-200">
            <Link
              href="/essential-oil-supplier-thane"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1A3C2F] hover:text-[#D4AF37] uppercase tracking-wider transition-colors"
            >
              Thane Supply Hub <ArrowRight size={16} />
            </Link>
            <Link
              href="/essential-oil-supplier-navi-mumbai"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1A3C2F] hover:text-[#D4AF37] uppercase tracking-wider transition-colors"
            >
              Navi Mumbai &amp; MIDC Supply <ArrowRight size={16} />
            </Link>
            <Link
              href="/essential-oil-supplier-palghar"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1A3C2F] hover:text-[#D4AF37] uppercase tracking-wider transition-colors"
            >
              Palghar &amp; Tarapur MIDC <ArrowRight size={16} />
            </Link>
            <Link
              href="/essential-oil-wholesale-supplier-india"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1A3C2F] hover:text-[#D4AF37] uppercase tracking-wider transition-colors"
            >
              Pan-India Wholesale Supply <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Authentic Customer Reviews */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} className="text-[#D4AF37] fill-[#D4AF37]" />
            ))}
          </div>
          <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F]">
            Customer Reviews
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <p className="text-gray-700 italic mb-4 text-sm leading-relaxed">
              &quot;Bhosale Sir the owner of Soham Enterprises, is well known and helps us to get
              fragrance for our business be it car fragrance, candle or any other business.&quot;
            </p>
            <p className="text-xs font-bold text-[#1A3C2F] uppercase tracking-wider">
              — Shrikant Landage
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <p className="text-gray-700 italic mb-4 text-sm leading-relaxed">
              &quot;Highly satisfied with Soham Enterprises. Best supplier for bulk essential oils
              with consistent quality and professional service.&quot;
            </p>
            <p className="text-xs font-bold text-[#1A3C2F] uppercase tracking-wider">
              — Sam Joshi
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <p className="text-gray-700 italic mb-4 text-sm leading-relaxed">
              &quot;Quality of any kind of their products is superb. I, self only build robust trust
              in market by using their raw materials.&quot;
            </p>
            <p className="text-xs font-bold text-[#1A3C2F] uppercase tracking-wider">
              — samadhan salunkhe
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <p className="text-gray-700 italic mb-4 text-sm leading-relaxed">
              &quot;Excellent quality of various oils. Mr. Bhosale the owner of this shop is very
              helpful. Cost r oils very affordable.&quot;
            </p>
            <p className="text-xs font-bold text-[#1A3C2F] uppercase tracking-wider">
              — Madhavi Rokade
            </p>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {MUMBAI_FAQS.map((faq) => (
            <div
              key={faq.q}
              className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm"
            >
              <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
                <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed pl-6">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
