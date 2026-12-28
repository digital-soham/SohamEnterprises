import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Phone, Sparkles } from "lucide-react";
import { getWhatsAppUrl, PHONE_DISPLAY, TEL_HREF } from "@/lib/contact";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sohamenterprises.vercel.app";
const pageUrl = `${baseUrl}/essential-oil-supplier-palghar`;

export const metadata: Metadata = {
  title: "Essential Oil Supplier for Palghar, Boisar & Tarapur MIDC",
  description:
    "Order bulk essential oils, carrier oils and fragrances for Palghar, Boisar and Tarapur MIDC. Request samples, wholesale prices and dispatch from Mumbai.",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: "Essential Oil Supplier for Palghar, Boisar & Tarapur MIDC | Soham Enterprises",
    description:
      "Order bulk essential oils, carrier oils and fragrances for Palghar, Boisar and Tarapur MIDC. Request samples, wholesale prices and dispatch from Mumbai.",
    url: pageUrl,
    type: "website",
    images: [
      {
        url: `${baseUrl}/logo.png`,
        width: 1200,
        height: 630,
        alt: "Soham Enterprises — Essential Oil Supplier Serving Palghar, Boisar and Tarapur MIDC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Essential Oil Supplier for Palghar, Boisar & Tarapur MIDC | Soham Enterprises",
    description:
      "Order bulk essential oils, carrier oils and fragrances for Palghar, Boisar and Tarapur MIDC. Request samples, wholesale prices and dispatch from Mumbai.",
    images: [`${baseUrl}/logo.png`],
  },
};

const faqs = [
  {
    q: "Do you have a shop or factory in Palghar or Boisar?",
    a: "Our shop and dispatch point are in Kalbadevi, Mumbai. We serve Palghar, Boisar and Tarapur MIDC from this location. Call ahead if you would like to collect an order in Mumbai.",
  },
  {
    q: "Can I order samples before buying in bulk?",
    a: "Yes. Tell us the product, application and trial quantity. We’ll confirm the available sample size, price and delivery options for your PIN code.",
  },
  {
    q: "What is the minimum order for essential oils?",
    a: "Minimum quantities and pack sizes vary by oil and grade. Send the quantity you need for each item so we can check the closest available pack and quote the total cost.",
  },
  {
    q: "How soon can you supply a unit in Tarapur MIDC?",
    a: "Timing depends on stock, packing and the transport route. Share the date your unit needs the goods. Ask for the expected dispatch date and estimated arrival separately, especially if your receiving gate has fixed hours.",
  },
  {
    q: "Can I get a GST invoice and a delivered price?",
    a: "Yes. Share your billing details, GSTIN and delivery PIN code. Ask for the product price, packing, GST and freight as separate amounts so you can compare quotes on the same basis.",
  },
];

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
        name: "Palghar Location Hub",
        item: pageUrl,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Essential Oil Wholesale Supply for Palghar, Boisar & Tarapur MIDC",
    provider: {
      "@type": "Organization",
      name: "Soham Enterprises",
      url: baseUrl,
    },
    areaServed: ["Palghar", "Boisar", "Tarapur MIDC", "Maharashtra"],
    url: pageUrl,
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  },
];

export default function PalgharSupplierPage() {
  const whatsappUrl = getWhatsAppUrl(
    "Hi Soham Enterprises, I am enquiring for supply to Palghar / Boisar / Tarapur MIDC. Please share wholesale quote and sample details."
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
          <span className="text-[#D4AF37]">Palghar Location Hub</span>
        </nav>

        {/* Hero Banner */}
        <section className="bg-[#1A3C2F] text-white rounded-3xl p-8 md:p-12 mb-14 shadow-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-4 border border-[#D4AF37]/30">
            <Sparkles size={13} />
            <span>Wholesale Supply from Kalbadevi, Mumbai</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight mb-5">
            Essential Oil Supplier Serving Palghar, Boisar and Tarapur MIDC
          </h1>

          <p className="text-white/85 text-base md:text-lg leading-relaxed max-w-3xl mb-8">
            Soham Enterprises supplies essential oils, carrier oils and fragrance compounds to soap
            makers, candle studios and cosmetic manufacturers across Palghar district. From a trial
            sample for a new soap bar to a repeat order for a factory in Tarapur MIDC, we handle
            enquiries and dispatch from our Mumbai shop.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={TEL_HREF}
              className="inline-flex items-center gap-2 bg-white text-[#1A3C2F] px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] transition-colors shadow"
            >
              <Phone size={15} />
              <span>Call {PHONE_DISPLAY}</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity shadow"
            >
              <MessageCircle size={16} />
              <span>Request Quote on WhatsApp</span>
            </a>
          </div>
        </section>

        {/* Essential oils and fragrance materials */}
        <section className="mb-14 bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1A3C2F] mb-6">
            Essential oils and fragrance materials for your business
          </h2>

          <div className="space-y-6 text-stone-700 leading-relaxed">
            <div>
              <h3 className="text-lg font-serif font-bold text-[#1A3C2F] mb-2">
                Botanical essential oils
              </h3>
              <p>
                Compare{" "}
                <Link
                  href="/products/lemongrass-oil"
                  className="font-semibold text-[#1A3C2F] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]"
                >
                  lemongrass oil
                </Link>{" "}
                and{" "}
                <Link
                  href="/products/peppermint-oil"
                  className="font-semibold text-[#1A3C2F] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]"
                >
                  peppermint oil
                </Link>{" "}
                for fresh scent profiles, or ask about lavender, rosemary and eucalyptus. If your
                formula calls for a particular botanical species or extraction method, include it
                with your enquiry so we can check the right grade.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-serif font-bold text-[#1A3C2F] mb-2">
                Fragrance oils for candles, soaps and home care
              </h3>
              <p>
                A fragrance that performs well in soy wax may behave differently in a soap base.
                Tell us what you make, the base you use and the scent you want. We can check sample
                availability for that application before you commit to a larger pack.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-serif font-bold text-[#1A3C2F] mb-2">
                Carrier oils for skincare and haircare
              </h3>
              <p>
                For almond, jojoba or other carrier oils, tell us whether your formula requires a
                refined or cold-pressed grade. If colour or natural odour matters to the finished
                product, ask for a sample to compare with your current oil.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-stone-100 flex flex-wrap gap-4 text-xs font-bold uppercase tracking-widest">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-[#1A3C2F] hover:text-[#D4AF37]"
            >
              <span>Browse the product catalogue</span>
              <ArrowRight size={13} />
            </Link>
            <Link
              href="/products/category/carrier-oils"
              className="inline-flex items-center gap-1.5 text-[#1A3C2F] hover:text-[#D4AF37]"
            >
              <span>Explore carrier oils</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </section>

        {/* Ordering for Palghar, Boisar and Tarapur MIDC */}
        <section className="mb-14">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1A3C2F] mb-6">
            Ordering for Palghar, Boisar and Tarapur MIDC
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-serif font-bold text-[#1A3C2F] mb-2">
                Palghar town and surrounding areas
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                For a small soap or skincare batch, share the oil name, trial quantity and delivery
                PIN code. If you plan to scale up after testing, request a second quote for your
                expected production quantity. You can then compare the cost per kilogram before
                choosing a pack.
              </p>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-serif font-bold text-[#1A3C2F] mb-2">
                Boisar workshops and production units
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                If you need several fragrances for a candle collection, list each scent and quantity
                separately. Tell us whether you need all samples together or would prefer available
                items first. We can check the difference in freight before you decide.
              </p>
            </div>

            <div className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-serif font-bold text-[#1A3C2F] mb-2">
                Tarapur MIDC factory deliveries
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                Include the company name, plot number, access gate, receiving hours and a contact at
                the unit. If your purchase office is in Mumbai and the goods are going to Boisar,
                specify the billing and delivery addresses separately. Mention any purchase order
                reference that needs to appear on the paperwork.
              </p>
            </div>
          </div>
        </section>

        {/* Why source from Soham Enterprises */}
        <section className="mb-14 bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1A3C2F] mb-6">
            Why source from Soham Enterprises?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-stone-700 leading-relaxed mb-6">
            <div>
              <h3 className="text-lg font-serif font-bold text-[#1A3C2F] mb-2">
                Compare a sample with your next batch
              </h3>
              <p className="text-sm md:text-base">
                Keep the sample label and your test notes. When you reorder, send the product code
                and batch reference so we can check whether the same lot is available. If the lot
                has changed, ask about a fresh sample before confirming production quantities.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-[#1A3C2F] mb-2">
                Check documents before placing a purchase order
              </h3>
              <p className="text-sm md:text-base">
                Tell us which records your quality team needs. We can check availability of a
                Certificate of Analysis (COA), a GC-MS report or other product documents for the
                requested material. Confirm the batch reference before approving the order.
              </p>
            </div>
          </div>
          <div className="pt-5 border-t border-stone-100 flex flex-wrap gap-4 text-xs font-bold uppercase tracking-widest">
            <Link
              href="/blog/how-to-test-essential-oil-purity-gc-ms-guide"
              className="inline-flex items-center gap-1.5 text-[#1A3C2F] hover:text-[#D4AF37]"
            >
              <span>How to read a COA and GC-MS report</span>
              <ArrowRight size={13} />
            </Link>
            <Link
              href="/blog/essential-oil-wholesale-price-india"
              className="inline-flex items-center gap-1.5 text-[#1A3C2F] hover:text-[#D4AF37]"
            >
              <span>Compare wholesale quotes</span>
              <ArrowRight size={13} />
            </Link>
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

        {/* Mumbai shop & Sample WhatsApp enquiry */}
        <section className="bg-[#F5F5F0] border border-stone-200 rounded-3xl p-8 md:p-10 mb-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
            <MapPin size={14} />
            <span>Visit our Mumbai shop or request a quote</span>
          </div>
          <p className="text-stone-700 text-sm md:text-base mb-4">
            Soham Enterprises, 20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor,
            Kalbadevi, Mumbai 400002. Monday to Saturday, 11:30 am to 6:00 pm.
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-bold uppercase tracking-wider text-[#1A3C2F] mb-6">
            <a
              href="mailto:sohamessentialoilsofficial@gmail.com"
              className="underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]"
            >
              sohamessentialoilsofficial@gmail.com
            </a>
            <Link
              href="/essential-oil-supplier-mumbai"
              className="underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]"
            >
              Mumbai shop
            </Link>
            <Link
              href="/essential-oil-supplier-thane"
              className="underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]"
            >
              Thane supply
            </Link>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#1A3C2F] mb-2 flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#D4AF37]" />
              <span>Sample WhatsApp enquiry</span>
            </h3>
            <p className="text-sm text-stone-700 italic leading-relaxed mb-5">
              &ldquo;Please quote for 5 kg of lemongrass oil for soap production at our Tarapur MIDC
              unit. Our delivery PIN code is _____. Could you confirm the sample size, batch COA
              availability, freight and expected dispatch date?&rdquo;
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={TEL_HREF}
                className="inline-flex items-center gap-2 bg-[#1A3C2F] text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-[#1A3C2F]/90 transition-colors"
              >
                <Phone size={15} />
                <span>Call {PHONE_DISPLAY}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:opacity-90 transition-opacity"
              >
                <MessageCircle size={16} />
                <span>Request Quote on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
