import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle, Sparkles } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/contact";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sohamenterprises.vercel.app";
const pageUrl = `${baseUrl}/essential-oils-for-spa-and-salon`;

export const metadata: Metadata = {
  title: {
    absolute: "Essential Oils for Spa and Salon | Soham Enterprises",
  },
  description:
    "Bulk massage oils, carrier oils and essential oils for spas and salons. Paid samples, wholesale rates, delivery in Mumbai and across India.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Essential Oils for Spa and Salon | Soham Enterprises",
    description:
      "Bulk massage oils, carrier oils and essential oils for spas and salons. Paid samples, wholesale rates, delivery in Mumbai and across India.",
    url: pageUrl,
    type: "website",
    images: [
      {
        url: `${baseUrl}/logo.png`,
        width: 1200,
        height: 630,
        alt: "Soham Enterprises — Essential Oils for Spa and Salon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Essential Oils for Spa and Salon | Soham Enterprises",
    description:
      "Bulk massage oils, carrier oils and essential oils for spas and salons. Paid samples, wholesale rates, delivery in Mumbai and across India.",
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
        name: "Spa and Salon",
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
          text: "Yes, we offer paid samples. Message us for the rate.",
        },
      },
      {
        "@type": "Question",
        name: "How is bulk pricing decided?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Wholesale rates depend on quantity. Message us the oils and quantity for a quote.",
        },
      },
      {
        "@type": "Question",
        name: "Do you supply small spas and salons?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Pack sizes start at 100 ml.",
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

const massageOils = [
  { name: "Sweet Almond", href: "/products/almond-oil-5" },
  { name: "Jojoba", href: "/products/jojoba-oil" },
  { name: "Argan", href: "/products/argan-oil" },
  { name: "Avocado", href: "/products/avocado-oil" },
  { name: "Apricot Kernel", href: "/products/apricot-oil" },
];

const aromaOils = [
  { name: "Lavender", href: "/products/lavender-oil" },
  { name: "Lemongrass", href: "/products/lemongrass-oil" },
  { name: "Peppermint", href: "/products/peppermint-oil" },
];

const faqs = [
  {
    q: "Can I order a sample first?",
    a: "Yes, we offer paid samples. Message us for the rate.",
  },
  {
    q: "How is bulk pricing decided?",
    a: "Wholesale rates depend on quantity. Message us the oils and quantity for a quote.",
  },
  {
    q: "Do you supply small spas and salons?",
    a: "Yes. Pack sizes start at 100 ml.",
  },
  {
    q: "Do you deliver outside Mumbai?",
    a: "Yes, by courier or transport across India.",
  },
];

export default function SpaAndSalonPage() {
  const sampleWhatsappUrl = getWhatsAppUrl(
    "Hi Soham Enterprises, I visited your Spa and Salon page and would like to request a paid sample."
  );
  const bulkWhatsappUrl = getWhatsAppUrl(
    "Hi Soham Enterprises, I visited your Spa and Salon page and would like to get a bulk quote."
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
          <span className="text-[#D4AF37]">Spa and Salon</span>
        </nav>

        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#1A3C2F] text-xs font-bold uppercase tracking-widest mb-4 border border-[#D4AF37]/30">
              <Sparkles size={13} className="text-[#D4AF37]" />
              <span>Spa &amp; Salon Supply • Since 2014</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#1A3C2F] leading-tight mb-5">
              Massage Oils and Essential Oils for Spas and Salons
            </h1>

            <p className="text-base md:text-lg text-stone-700 leading-relaxed mb-7">
              Soham Enterprises has supplied from Kalbadevi, Mumbai since 2014. Order a paid sample
              to try with your clients, then restock in bulk from 100 ml to 25 kg.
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
                alt="Sweet almond massage oil for spas"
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
              Carrier oils for massage and treatments
            </h2>
            <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-5">
              {massageOils.map((oil, idx) => (
                <span key={oil.href}>
                  <Link
                    href={oil.href}
                    className="font-semibold text-[#1A3C2F] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]"
                  >
                    {oil.name}
                  </Link>
                  {idx < massageOils.length - 2
                    ? ", "
                    : idx === massageOils.length - 2
                    ? " and "
                    : "."}
                </span>
              ))}
            </p>
            <Link
              href="/essential-oils-for-cosmetic-manufacturers"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#1A3C2F] hover:text-[#D4AF37]"
            >
              <span>Cosmetic Manufacturers Supply</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-serif font-bold text-[#1A3C2F] mb-4">
              Essential oils for blends and aromatherapy
            </h2>
            <p className="text-stone-700 text-sm md:text-base leading-relaxed mb-5">
              {aromaOils.map((oil, idx) => (
                <span key={oil.href}>
                  <Link
                    href={oil.href}
                    className="font-semibold text-[#1A3C2F] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]"
                  >
                    {oil.name}
                  </Link>
                  {idx < aromaOils.length - 2
                    ? ", "
                    : idx === aromaOils.length - 2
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

        {/* Diffusers + How ordering works */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-serif font-bold text-[#1A3C2F] mb-4">
              Oils for diffusers and room fragrance
            </h2>
            <p className="text-stone-700 text-sm md:text-base leading-relaxed">
              Essential oils and fragrance oils for spa diffusers and reception areas.
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-serif font-bold text-[#1A3C2F] mb-4">
              How ordering works
            </h2>
            <ul className="space-y-3 text-sm md:text-base text-stone-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0 mt-1" />
                <span>Tell us the oils and quantity you need.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0 mt-1" />
                <span>Test a paid sample.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0 mt-1" />
                <span>Confirm your order with a GST invoice.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0 mt-1" />
                <span>
                  We dispatch across India. Same-day Mumbai delivery depends on your location, so
                  ask us to confirm it.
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
              Need massage or aromatherapy oils for your spa or salon?
            </h2>
            <p className="text-white/75 text-sm md:text-base max-w-xl">
              Message us with your required oils and pack sizes (100 ml to 25 kg) for sample rates
              or bulk pricing.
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
