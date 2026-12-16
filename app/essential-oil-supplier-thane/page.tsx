import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Phone, MessageSquare, MapPin, Clock, Star, CheckCircle2, ShieldCheck, Sparkles, HelpCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Essential Oil Supplier in Thane | Soham Enterprises",
  },
  description: "Bulk & pure essential oil supplier serving Thane, Maharashtra. Source lavender, eucalyptus, lemongrass & candle fragrance oils from Soham Enterprises.",
  alternates: {
    canonical: "https://sohamenterprises.vercel.app/essential-oil-supplier-thane",
  },
  openGraph: {
    title: "Essential Oil Supplier in Thane | Soham Enterprises",
    description: "Bulk & pure essential oil supplier serving Thane, Maharashtra. Source lavender, eucalyptus, lemongrass & candle fragrance oils from Soham Enterprises.",
    url: "https://sohamenterprises.vercel.app/essential-oil-supplier-thane",
    siteName: "Soham Enterprises",
    images: [
      {
        url: "/images/essential-oil-supplier-thane-soham-enterprises.webp",
        width: 1200,
        height: 800,
        alt: "Pure essential oils and fragrance raw materials supplied to Thane businesses by Soham Enterprises",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Essential Oil Supplier in Thane | Soham Enterprises",
    description: "Bulk & pure essential oil supplier serving Thane, Maharashtra. Source lavender, eucalyptus, lemongrass & candle fragrance oils from Soham Enterprises.",
    images: ["/images/essential-oil-supplier-thane-soham-enterprises.webp"],
  },
};

const thaneJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Store",
      "@id": "https://sohamenterprises.vercel.app/#organization",
      "name": "Soham Enterprises",
      "url": "https://sohamenterprises.vercel.app/essential-oil-supplier-thane",
      "telephone": "+919930996570",
      "foundingDate": "2014-06-03",
      "description": "Supplier of 100% pure essential oils, carrier oils, candle fragrance oils, and perfume raw materials serving manufacturers, spas, and small businesses in Thane, Maharashtra from Kalbadevi, Mumbai.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi",
        "addressLocality": "Mumbai",
        "addressRegion": "Maharashtra",
        "postalCode": "400002",
        "addressCountry": "IN"
      },
      "areaServed": [
        { "@type": "City", "name": "Thane" },
        { "@type": "City", "name": "Mumbai" }
      ],
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "11:30",
          "closes": "18:00"
        }
      ],
      "sameAs": [
        "https://maps.google.com/maps?cid=4273157469694114729",
        "https://wa.me/919930282855"
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "26",
        "bestRating": "5"
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does Soham Enterprises have a physical shop in Thane?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Our physical store and dispatch hub is located at 20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi, Mumbai 400002, and we supply businesses and individual buyers across Thane via direct dispatch and store pickup."
          }
        },
        {
          "@type": "Question",
          "name": "Can Thane candle, soap, and cosmetic makers order wholesale quantities?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We supply pure essential oils, carrier oils, candle fragrance oils, and perfume raw materials in both trial packs and bulk commercial quantities for Thane-based manufacturers, spas, and small businesses."
          }
        },
        {
          "@type": "Question",
          "name": "How do I request wholesale prices or place an order from Thane?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Send your required oil names and quantities on WhatsApp at +91 99302 82855 or call +91 99309 96570 Monday to Saturday between 11:30 AM and 6:00 PM."
          }
        },
        {
          "@type": "Question",
          "name": "Can I visit your store from Thane to test fragrances before buying?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Our Kalbadevi store is easily accessible from Thane via Central Line trains (to Masjid Bunder/CSMT) or Western Line (to Marine Lines) and is open Monday to Saturday, 11:30 AM – 6:00 PM."
          }
        }
      ]
    }
  ]
};

export default function ThaneLocationPage() {
  return (
    <main className="min-h-screen bg-[#FDFCF8] text-[#1A3C2F] pt-24 pb-20">
      {/* Inject Structured Data Schema directly in SSR HTML */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(thaneJsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-6 py-4 text-xs tracking-wider uppercase text-gray-500">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="text-[#1A3C2F] font-bold" aria-current="page">Thane Location Hub</li>
        </ol>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-4 pb-12">
        <div className="bg-[#1A3C2F] text-[#FDFCF8] rounded-3xl p-8 md:p-14 relative overflow-hidden shadow-2xl border border-[#D4AF37]/30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-6">
              <Sparkles size={14} /> Wholesale B2B &amp; Direct Supply Serving Thane
            </div>

            {/* Exact H1 Hierarchy */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6 text-white">
              Bulk &amp; Pure Essential Oil Supplier Serving Thane, Maharashtra
            </h1>

            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-6 font-light">
              For soap makers, scented candle studios, cosmetic formulators, and wellness businesses in Thane, sourcing reliable aromatic raw materials often means balancing batch purity against wholesale pricing. Soham Enterprises supplies 100% pure essential oils, carrier oils, and fragrance compounds directly to buyers across Thane from our established storefront in Kalbadevi, Mumbai (400002).
            </p>

            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-8 font-light">
              Operating since 2014 in South Mumbai’s primary chemical and perfumery trading district, we bridge the gap between wholesale market pricing and hands-on formulation support—whether you are testing small-batch prototypes in Thane West or scaling regular production runs across the Thane–Bhiwandi industrial belt.
            </p>

            {/* CTA Block */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1 text-sm text-white/90">
                <p className="font-bold text-[#D4AF37]">CTA Block: Direct Thane Sourcing &amp; Dispatch</p>
                <p>Call: <a href="tel:+919930996570" className="underline font-bold hover:text-[#D4AF37]">+91 99309 96570</a> | WhatsApp: <a href="https://wa.me/919930282855" target="_blank" rel="noopener noreferrer" className="underline font-bold text-green-400 hover:text-green-300">+91 99302 82855</a></p>
                <p className="text-xs text-white/70">Dispatch &amp; Storefront: 20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi, Mumbai 400002</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+919930996570"
                  className="px-5 py-3 rounded-xl bg-white text-[#1A3C2F] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37] hover:text-white transition-all shadow-md flex items-center gap-2"
                >
                  <Phone size={14} /> Call Now
                </a>
                <a
                  href="https://wa.me/919930282855?text=Hi%2C%20I%20am%20in%20Thane%20and%20looking%20for%20pure%20essential%20oils."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 rounded-xl bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#1ebe5d] transition-all shadow-md flex items-center gap-2"
                >
                  <MessageSquare size={14} /> WhatsApp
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
            src="/images/essential-oil-supplier-thane-soham-enterprises.webp"
            alt="Pure essential oils and fragrance raw materials supplied to Thane businesses by Soham Enterprises"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6 md:p-10">
            <p className="text-white text-sm md:text-lg font-serif">
              Direct Supply &amp; Daily Dispatch to Thane Industrial, Cosmetic &amp; Home Fragrance Makers
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="border-b border-[#D4AF37]/30 pb-4 mb-8">
          <h2 className="text-2xl md:text-4xl font-serif text-[#1A3C2F]">
            Essential Oils &amp; Aroma Raw Materials Supplied to Thane
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg md:text-xl font-serif text-[#1A3C2F] mb-3 flex items-start gap-2">
              <span className="text-[#D4AF37] font-bold">1.</span> Wholesale Pure Essential Oils for Manufacturing
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              We supply botanical essential oils for commercial and small-batch manufacturing across Thane, including Eucalyptus &amp; Peppermint Essential Oils, Lavender &amp; Rosemary Essential Oils, and Lemongrass &amp; Lemon Essential Oils.
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg md:text-xl font-serif text-[#1A3C2F] mb-3 flex items-start gap-2">
              <span className="text-[#D4AF37] font-bold">2.</span> Candle Fragrance Oils &amp; Home Aroma Compounds
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Thane’s growing community of home-fragrance and gifting brands relies on steady fragrance throw. We supply dedicated candle fragrance oils, reed diffuser oil refills, air freshener fragrances, and car perfume compounds suited for soy wax, paraffin, and liquid diffuser bases.
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg md:text-xl font-serif text-[#1A3C2F] mb-3 flex items-start gap-2">
              <span className="text-[#D4AF37] font-bold">3.</span> Carrier Oils &amp; Custom Essential Oil Blending
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              For spas, massage practitioners, and boutique skincare labels in Thane, we provide carrier oils for massage and dilution, custom essential oil blending assistance, and ready-to-fill aromatherapy roll-ons.
            </p>
          </div>
        </div>
      </section>

      {/* Solving Sourcing Challenges & B2B Section Image */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl md:text-4xl font-serif text-[#1A3C2F] mb-6">
              Solving Sourcing Challenges for Thane Makers &amp; Brands
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A3C2F] text-base mb-1">Eliminating Middleman Markups</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Buying directly from an established Kalbadevi supplier connects Thane businesses to primary Mumbai wholesale rates rather than multi-tier retail resellers.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A3C2F] text-base mb-1">Consistent Aroma Across Repeat Production Runs</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    When your customers reorder a signature candle or soap bar, the scent must match previous batches. We prioritize uniform quality and clear oil identification on every order.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A3C2F] text-base mb-1">Option to Evaluate Samples Before Bulk Commitment</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Thane buyers can order smaller trial packs first—or take a direct train to Marine Lines or Masjid Bunder to test fragrance profiles in person with owner Mr. Bhosale before placing bulk orders.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-80 md:h-[420px] rounded-3xl overflow-hidden shadow-lg border border-stone-200">
            <Image
              src="/images/bulk-candle-soap-essential-oils-thane-maharashtra.webp"
              alt="Wholesale lavender, eucalyptus, and candle fragrance oils for Thane manufacturers"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Why Thane Businesses Source from Soham Enterprises */}
      <section className="bg-[#1A3C2F] text-[#FDFCF8] py-16 my-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] text-xs">Direct Partnership</span>
            <h2 className="text-3xl md:text-4xl font-serif mt-2 text-white">
              Why Thane Businesses Source from Soham Enterprises
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl">
              <ShieldCheck className="text-[#D4AF37] mb-4" size={28} />
              <h3 className="font-bold text-white text-base mb-2">12+ Years of Supply Track Record</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Founded in June 2014 on Old Hanuman Lane, Kalbadevi, serving retail and B2B buyers across the Mumbai Metropolitan Region.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl">
              <Star className="text-[#D4AF37] mb-4 fill-[#D4AF37]" size={28} />
              <h3 className="font-bold text-white text-base mb-2">5.0-Star Rating Across 26 Google Reviews</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Verified feedback from business owners, bulk buyers, and formulators highlighting product purity, fair pricing, and helpful guidance.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl">
              <Phone className="text-[#D4AF37] mb-4" size={28} />
              <h3 className="font-bold text-white text-base mb-2">Single-Point B2B Coordination</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Fast stock confirmation, quote sharing, and dispatch coordination via phone (+91 99309 96570) or WhatsApp (+91 99302 82855).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Thane & Extended MMR Delivery Coverage */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-stone-50 border border-stone-200 rounded-3xl p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F] mb-4">
            Thane &amp; Extended MMR Delivery Coverage
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            We coordinate regular supply and courier dispatch from Kalbadevi to commercial hubs, industrial estates, and residential studios across Thane, including <strong>Thane Commercial &amp; Industrial Zones</strong> (Wagle Industrial Estate, Kolshet Road, Pokhran Road No. 1 &amp; 2, Majiwada, Kasarvadavali, and the Thane–Bhiwandi logistics corridor), <strong>Thane Residential &amp; Retail Hubs</strong> (Thane West – Naupada, Panchpakhadi, Hiranandani Estate, Ghodbunder Road, Vasant Vihar – and Thane East / Kopri), and <strong>Neighbouring MMR Hubs</strong> (Mulund, Bhandup, Airoli, Rabale, and our regular{" "}
            <Link
              href="/essential-oil-supplier-navi-mumbai"
              className="text-[#D4AF37] font-semibold underline hover:text-[#1A3C2F] transition-colors"
            >
              bulk essential oil supply in Navi Mumbai and Taloja MIDC
            </Link>).
          </p>
        </div>
      </section>

      {/* Direct Access from Thane with Internal Link */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-8 md:p-12 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F] mb-4">
            Direct Access from Thane to Mumbai’s Wholesale Fragrance Hub
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
            Thane’s manufacturing units and D2C beauty entrepreneurs benefit from direct rail and road connectivity to South Mumbai’s historic Kalbadevi–Princess Street aromatic market. Whether you prefer doorstep courier dispatch to your Thane workshop or an in-person visit to our{" "}
            <Link
              href="/essential-oil-supplier-mumbai"
              className="text-[#D4AF37] font-semibold underline hover:text-[#1A3C2F] transition-colors"
            >
              Kalbadevi wholesale essential oil store in Mumbai
            </Link>{" "}
            at 20/24 Old Hanuman Lane (2nd Floor, near K M Chavan Tailor) during our Monday–Saturday store hours (11:30 AM – 6:00 PM), Soham Enterprises makes restocking straightforward.
          </p>

          <div className="flex flex-wrap gap-4 pt-4 border-t border-stone-100">
            <Link
              href="/essential-oil-supplier-mumbai"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1A3C2F] hover:text-[#D4AF37] uppercase tracking-wider transition-colors"
            >
              Explore Mumbai Location Details <ArrowRight size={16} />
            </Link>
            <Link
              href="/essential-oil-supplier-navi-mumbai"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1A3C2F] hover:text-[#D4AF37] uppercase tracking-wider transition-colors"
            >
              Explore Navi Mumbai Supply Hub <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F]">
            Frequently Asked Questions for Thane Buyers
          </h2>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
              <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
              Does Soham Enterprises have a physical shop in Thane?
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed pl-6">
              No. Our physical store and dispatch hub is located at 20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi, Mumbai 400002, and we supply businesses and individual buyers across Thane via direct dispatch and store pickup.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
              <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
              Can Thane candle, soap, and cosmetic makers order wholesale quantities?
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed pl-6">
              Yes. We supply pure essential oils, carrier oils, candle fragrance oils, and perfume raw materials in both trial packs and bulk commercial quantities for Thane-based manufacturers, spas, and small businesses.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
              <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
              How do I request wholesale prices or place an order from Thane?
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed pl-6">
              Send your required oil names and quantities on WhatsApp at +91 99302 82855 or call +91 99309 96570 Monday to Saturday between 11:30 AM and 6:00 PM.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
              <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
              Can I visit your store from Thane to test fragrances before buying?
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed pl-6">
              Yes. Our Kalbadevi store is easily accessible from Thane via Central Line trains (to Masjid Bunder/CSMT) or Western Line (to Marine Lines) and is open Monday to Saturday, 11:30 AM – 6:00 PM.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 lg:px-6 mt-12">
        <div className="bg-[#F5F5F0] border border-stone-200 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-stone-700">
            Ordering for delivery outside Thane? Explore our Pan-India wholesale supply options.
          </p>
          <Link
            href="/essential-oil-wholesale-supplier-india"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1A3C2F] hover:text-[#D4AF37] shrink-0"
          >
            <span>Wholesale Supply in India</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </main>
  );
}
