import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, Phone, MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { getWhatsAppUrl, PHONE_DISPLAY, TEL_HREF } from "@/lib/contact";

export default function AboutPage() {
  const whatsappUrl = getWhatsAppUrl(
    "Hi Soham Enterprises, I would like to know more about your bulk essential oils and wholesale supply."
  );

  return (
    <main className="min-h-screen bg-[#FDFCF8] text-[#1A3C2F] pt-36 pb-24">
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
          <span className="text-[#D4AF37]">Our Story</span>
        </nav>

        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37] block mb-3">
              Est. 2014 • Kalbadevi, Mumbai
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#1A3C2F] leading-tight mb-6">
              About Soham Enterprises
            </h1>
            <p className="text-base md:text-lg text-stone-700 leading-relaxed mb-4">
              Founded in 2014 by Mr. Bhosale in Old Hanuman Lane, Kalbadevi (Zaveri Bazaar),
              Mumbai, Soham Enterprises is a B2B wholesale supplier of essential oils,
              cold-pressed carrier oils, aroma chemicals, fragrance oils, and traditional botanical
              extracts.
            </p>
            <p className="text-base text-stone-700 leading-relaxed mb-6">
              Operating directly from our Kalbadevi supply office, we serve candle makers,
              cold-process and melt-and-pour soap manufacturers, cosmetic and skincare brands,
              Ayurvedic formulators, spas, salons, and distributors across Mumbai, Thane, Navi
              Mumbai, and all of India.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:opacity-90"
              >
                <MessageCircle size={15} />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={TEL_HREF}
                className="inline-flex items-center gap-2 bg-[#1A3C2F] text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#1A3C2F]/90"
              >
                <Phone size={15} />
                <span>Call {PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border-4 border-[#D4AF37]/30 shadow-xl bg-white">
              <Image
                src="/images/soham-enterprises-essential-oil-supplier-mumbai.webp"
                alt="Soham Enterprises essential oil wholesale supply office in Kalbadevi, Mumbai"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Key Facts Strip */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {[
            { num: "2014", label: "Established in Mumbai" },
            { num: "80+", label: "Oils, Extracts & Compounds" },
            { num: "100 ml – 25 kg", label: "Samples to Bulk Drums" },
            { num: "Pan-India", label: "Courier & Freight Dispatch" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-stone-200 rounded-2xl p-5 text-center shadow-sm"
            >
              <p className="text-2xl md:text-3xl font-serif font-bold text-[#1A3C2F] mb-1">
                {stat.num}
              </p>
              <p className="text-xs uppercase tracking-wider text-stone-500 font-semibold">
                {stat.label}
              </p>
            </div>
          ))}
        </section>

        {/* How We Work */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-3">
              <ShieldCheck size={16} />
              <span>Quality &amp; Documentation</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-[#1A3C2F] mb-4">
              Transparent B2B Sourcing
            </h2>
            <p className="text-sm md:text-base text-stone-700 leading-relaxed mb-4">
              Commercial formulators and small-batch makers rely on consistent raw materials. We
              provide Certificates of Analysis (COA), GC-MS Reports, and Safety Data Sheets
              (SDS/MSDS) on request, along with paid product samples (starting from 100 ml) so you
              can test every oil in your soap, candle, or skincare formula before placing bulk
              orders.
            </p>
            <ul className="space-y-2 text-sm text-stone-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0" />
                <span>Pack sizes: 100 ml, 500 ml, 1 kg, 5 kg carboys, and 25 kg drums</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#D4AF37] shrink-0" />
                <span>Payment via Advance Payment, UPI, or Bank Transfer with GST invoice</span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-stone-200 rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-3">
              <Truck size={16} />
              <span>Pickup &amp; Pan-India Dispatch</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-[#1A3C2F] mb-4">
              Mumbai Office &amp; Nationwide Delivery
            </h2>
            <p className="text-sm md:text-base text-stone-700 leading-relaxed mb-4">
              Customers can visit our Kalbadevi supply office directly (Monday to Saturday, 11:30 AM
              – 6:00 PM) to evaluate fragrances and collect orders, or place orders by phone and
              WhatsApp. We arrange same-day delivery in Mumbai (subject to location and
              feasibility) and dispatch across India via courier and transport services.
            </p>
            <div className="flex items-start gap-2 text-sm text-stone-700 pt-2 border-t border-stone-100">
              <MapPin size={16} className="text-[#D4AF37] shrink-0 mt-0.5" />
              <span>
                20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi, Mumbai
                400002
              </span>
            </div>
          </div>
        </section>

        {/* Explore Links */}
        <section className="bg-[#1A3C2F] text-white rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-serif font-bold mb-2">
              Explore Our Catalog &amp; Wholesale Guides
            </h2>
            <p className="text-white/75 text-sm max-w-xl">
              Browse 80+ essential oils, carrier oils, and aroma chemicals or read our formulation
              and wholesale pricing guides.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#1A3C2F] px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors"
            >
              <span>Browse Products</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/essential-oil-wholesale-supplier-india"
              className="inline-flex items-center gap-2 border border-white/30 text-white px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-[#1A3C2F] transition-colors"
            >
              <span>India Wholesale Supply</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
