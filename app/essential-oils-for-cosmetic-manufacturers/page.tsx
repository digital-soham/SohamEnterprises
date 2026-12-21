import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/contact";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sohamenterprises.vercel.app";
const pageUrl = `${baseUrl}/essential-oils-for-cosmetic-manufacturers`;

export const metadata: Metadata = {
  title: {
    absolute: "Essential Oils for Cosmetic Manufacturers | Soham Enterprises",
  },
  description:
    "Bulk essential oils and carrier oils for cosmetic and skincare brands. COA and GC-MS on request, paid samples, dispatch across India from Mumbai.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Essential Oils for Cosmetic Manufacturers | Soham Enterprises",
    description:
      "Bulk essential oils and carrier oils for cosmetic and skincare brands. COA and GC-MS on request, paid samples, dispatch across India from Mumbai.",
    url: pageUrl,
    type: "website",
    images: [
      {
        url: `${baseUrl}/logo.png`,
        width: 1200,
        height: 630,
        alt: "Soham Enterprises — Essential Oils for Cosmetic Manufacturers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Essential Oils for Cosmetic Manufacturers | Soham Enterprises",
    description:
      "Bulk essential oils and carrier oils for cosmetic and skincare brands. COA and GC-MS on request, paid samples, dispatch across India from Mumbai.",
    images: [`${baseUrl}/logo.png`],
  },
};

const structuredData = [
  {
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
        name: "Cosmetic Manufacturers",
        item: pageUrl,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Can I order a sample first?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we offer paid samples. Message us with the products you want to test and we will share the rate.",
        },
      },
      {
        "@type": "Question",
        name: "How is bulk pricing decided?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We offer wholesale rates that depend on quantity. Message us the product and quantity for a quote.",
        },
      },
      {
        "@type": "Question",
        name: "What pack sizes do you supply?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "100 ml to 25 kg.",
        },
      },
      {
        "@type": "Question",
        name: "Do you provide COA and GC-MS?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "On request.",
        },
      },
      {
        "@type": "Question",
        name: "Do you deliver outside Mumbai?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, by courier or transport across India.",
        },
      },
    ],
  },
];

const carrierOils = [
  { name: "Jojoba", href: "/products/jojoba-oil" },
  { name: "Sweet Almond", href: "/products/almond-oil-5" },
  { name: "Argan", href: "/products/argan-oil" },
  { name: "Rosehip", href: "/products/rose-hip" },
  { name: "Apricot Kernel", href: "/products/apricot-oil" },
  { name: "Avocado", href: "/products/avocado-oil" },
];

const personalCareOils = [
  { name: "Lavender", href: "/products/lavender-oil" },
  { name: "Lemongrass", href: "/products/lemongrass-oil" },
  { name: "Peppermint", href: "/products/peppermint-oil" },
];

const faqs = [
  {
    q: "Can I order a sample first?",
    a: "Yes, we offer paid samples. Message us with the products you want to test and we will share the rate.",
  },
  {
    q: "How is bulk pricing decided?",
    a: "We offer wholesale rates that depend on quantity. Message us the product and quantity for a quote.",
  },
  {
    q: "What pack sizes do you supply?",
    a: "100 ml to 25 kg.",
  },
  {
    q: "Do you provide COA and GC-MS?",
    a: "On request.",
  },
  {
    q: "Do you deliver outside Mumbai?",
    a: "Yes, by courier or transport across India.",
  },
];

export default function CosmeticManufacturersPage() {
  const sampleWhatsappUrl = getWhatsAppUrl(
    "Hi Soham Enterprises, I visited your Cosmetic Manufacturers page and would like to request a paid sample."
  );
  const bulkWhatsappUrl = getWhatsAppUrl(
    "Hi Soham Enterprises, I visited your Cosmetic Manufacturers page and would like to get a bulk quote."
  );

  return (
    <main className="min-h-screen bg-[#FDFCF8] text-[#1A3C2F] pt-32 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="max-w-5xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-500 mb-8"
        >
          <Link href="/" className="hover:text-[#1A3C2F]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#D4AF37]">Cosmetic Manufacturers</span>
        </nav>

        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#1A3C2F] text-xs font-bold uppercase tracking-widest mb-4 border border-[#D4AF37]/30">
              <Sparkles size={13} className="text-[#D4AF37]" />
              <span>Cosmetic &amp; Skincare Supply • Since 2014</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#1A3C2F] leading-tight mb-5">
              Essential and Carrier Oils for Cosmetic Manufacturers
            </h1>

            <p className="text-base md:text-lg text-stone-700 leading-relaxed mb-7">
              Soham Enterprises has supplied from Kalbadevi, Mumbai since 2014. Order a paid sample
              to test in your formulation, then buy in bulk from 100 ml to 25 kg.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={sampleWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity shadow-sm"
              >
                <MessageCircle size={16} />
                <span>Request a Sample on WhatsApp</span>
              </a>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-[#1A3C2F] text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#1A3C2F]/90 transition-colors"
              >
                <span>Browse All Products</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] rounded-3xl overflow-hidden border-4 border-[#D4AF37]/30 shadow-xl bg-white">
              <Image
                src="/images/blog/cold-pressed-carrier-oils-ayurvedic.webp"
                alt="Cold-pressed carrier oils for cosmetic formulation"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Carrier oils + Essential oils */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-serif font-bold text-[#1A3C2F] mb-4">
              Carrier oils for creams, serums and hair oils
            </h2>
            <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-5">
              {carrierOils.map((oil, idx) => (
                <span key={oil.href}>
                  <Link
                    href={oil.href}
                    className="font-semibold text-[#1A3C2F] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]"
                  >
                    {oil.name}
                  </Link>
                  {idx < carrierOils.length - 2
                    ? ", "
                    : idx === carrierOils.length - 2
                    ? " and "
                    : "."}
                </span>
              ))}
            </p>
            <Link
              href="/blog/top-carrier-oils-for-ayurvedic-cosmetics-formulation"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#1A3C2F] hover:text-[#D4AF37]"
            >
              <span>Read our Carrier Oils Formulation Guide</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-serif font-bold text-[#1A3C2F] mb-4">
              Essential oils for personal care
            </h2>
            <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-5">
              {personalCareOils.map((oil, idx) => (
                <span key={oil.href}>
                  <Link
                    href={oil.href}
                    className="font-semibold text-[#1A3C2F] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]"
                  >
                    {oil.name}
                  </Link>
                  {idx < personalCareOils.length - 2
                    ? ", "
                    : idx === personalCareOils.length - 2
                    ? " and "
                    : "."}
                </span>
              ))}{" "}
              Ask us for the full list.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#1A3C2F] hover:text-[#D4AF37]"
            >
              <span>View Full Product Catalog</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </section>

        {/* Documents + How ordering works */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-serif font-bold text-[#1A3C2F] mb-4">
              Documents for your quality team
            </h2>
            <p className="text-stone-700 text-sm md:text-base leading-relaxed">
              COA and GC-MS reports are available on request. Tell us the product and we will
              confirm what we have for it.
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-serif font-bold text-[#1A3C2F] mb-4">
              How ordering works
            </h2>
            <ul className="space-y-3 text-sm md:text-base text-stone-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0 mt-1" />
                <span>Send the product name and quantity.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0 mt-1" />
                <span>Test a sample.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0 mt-1" />
                <span>Confirm your bulk order with a GST invoice.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0 mt-1" />
                <span>
                  We dispatch across India. Same-day delivery in Mumbai depends on your location,
                  so ask us to confirm it.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-14">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1A3C2F] mb-6">FAQs</h2>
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

        {/* Closing CTA */}
        <section className="bg-[#1A3C2F] text-white rounded-3xl p-8 md:p-12 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-2">
              Ready to source for your cosmetic or skincare line?
            </h2>
            <p className="text-white/75 text-sm md:text-base max-w-xl">
              Message us with your product list and quantity (100 ml to 25 kg) for sample rates or
              bulk pricing.
            </p>
          </div>
          <a
            href={bulkWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#1A3C2F] px-7 py-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors shrink-0 shadow-lg"
          >
            <MessageCircle size={16} />
            <span>Get a Bulk Quote</span>
          </a>
        </section>
      </div>
    </main>
  );
}
