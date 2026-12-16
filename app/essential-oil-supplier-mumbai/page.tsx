import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Phone, MessageSquare, MapPin, Clock, Star, CheckCircle2, ShieldCheck, Sparkles, HelpCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Essential Oil Supplier in Mumbai | Soham Enterprises",
  },
  description: "Source 100% pure & bulk essential oils in Mumbai from Soham Enterprises, Kalbadevi. Wholesale & retail supply for soaps, candles, spas & cosmetics.",
  alternates: {
    canonical: "https://sohamenterprises.vercel.app/essential-oil-supplier-mumbai",
  },
  openGraph: {
    title: "Essential Oil Supplier in Mumbai | Soham Enterprises",
    description: "Source 100% pure & bulk essential oils in Mumbai from Soham Enterprises, Kalbadevi. Wholesale & retail supply for soaps, candles, spas & cosmetics.",
    url: "https://sohamenterprises.vercel.app/essential-oil-supplier-mumbai",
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
    description: "Source 100% pure & bulk essential oils in Mumbai from Soham Enterprises, Kalbadevi. Wholesale & retail supply for soaps, candles, spas & cosmetics.",
    images: ["/images/soham-enterprises-essential-oil-supplier-mumbai.webp"],
  },
};

const mumbaiJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Store",
      "@id": "https://sohamenterprises.vercel.app/#organization",
      "name": "Soham Enterprises",
      "url": "https://sohamenterprises.vercel.app/",
      "telephone": "+919930996570",
      "foundingDate": "2014-06-03",
      "description": "Mumbai-based supplier of 100% pure essential oils, carrier oils, aromatherapy blends, perfume raw materials, and candle fragrance oils for wholesale and retail buyers.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi",
        "addressLocality": "Mumbai",
        "addressRegion": "Maharashtra",
        "postalCode": "400002",
        "addressCountry": "IN"
      },
      "areaServed": { "@type": "City", "name": "Mumbai" },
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
          "name": "Where is Soham Enterprises located in Mumbai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Soham Enterprises is located at 20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi, Mumbai, Maharashtra 400002, close to Princess Street and Zaveri Bazaar."
          }
        },
        {
          "@type": "Question",
          "name": "What are your store timings in Kalbadevi?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We are open Monday to Saturday from 11:30 AM to 6:00 PM, and closed on Sundays. Calling or messaging on WhatsApp before visiting is recommended for bulk enquiries."
          }
        },
        {
          "@type": "Question",
          "name": "Do you supply essential oils in bulk for candle, soap, and cosmetic manufacturing?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We supply pure essential oils, carrier oils, candle fragrance oils, and perfume raw materials for small-batch makers, spas, resellers, and commercial manufacturers across Mumbai."
          }
        },
        {
          "@type": "Question",
          "name": "Which essential oils are available at Soham Enterprises?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We stock classic and high-demand oils including Lavender, Eucalyptus, Lemongrass, Peppermint, Rosemary, and Lemon essential oils, alongside carrier oils, aromatherapy blends, roll-ons, and diffuser fragrances."
          }
        },
        {
          "@type": "Question",
          "name": "Can I visit the shop in Mumbai to check oil fragrances before placing an order?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can visit our Kalbadevi location during working hours (11:30 AM – 6:00 PM, Mon–Sat) to discuss your application requirements and evaluate products in person."
          }
        },
        {
          "@type": "Question",
          "name": "How can I get a price list or place an order?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can call us directly at +91 99309 96570 or message us on WhatsApp at +91 99302 82855 with the oils and quantities you need."
          }
        }
      ]
    }
  ]
};

export default function MumbaiLocationPage() {
  return (
    <main className="min-h-screen bg-[#FDFCF8] text-[#1A3C2F] pt-24 pb-20">
      {/* Inject Structured Data Schema directly in SSR HTML */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(mumbaiJsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-6 py-4 text-xs tracking-wider uppercase text-gray-500">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="text-[#1A3C2F] font-bold" aria-current="page">Mumbai Location Hub</li>
        </ol>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-4 pb-12">
        <div className="bg-[#1A3C2F] text-[#FDFCF8] rounded-3xl p-8 md:p-14 relative overflow-hidden shadow-2xl border border-[#D4AF37]/30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-6">
              <Sparkles size={14} /> Kalbadevi • Princess Street Fragrance Hub • South Mumbai
            </div>

            {/* Exact H1 Hierarchy */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6 text-white">
              Pure &amp; Bulk Essential Oil Supplier in Mumbai – Soham Enterprises
            </h1>

            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-6 font-light">
              Sourcing consistent essential oils in Mumbai can be challenging when batch quality fluctuates between suppliers. Operating from Old Hanuman Lane in Kalbadevi (near Princess Street and Zaveri Bazaar) since 2014, Soham Enterprises supplies essential oils, carrier oils, and fragrance raw materials to manufacturers, small businesses, spas, and individual buyers across Mumbai.
            </p>

            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-8 font-light">
              Whether you need bulk quantities for commercial soap, candle, and cosmetic production or smaller packs for retail and aromatherapy blends, you can visit our Kalbadevi store in person to evaluate aroma profiles or order directly via phone and WhatsApp.
            </p>

            {/* CTA Block */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1 text-sm text-white/90">
                <p className="font-bold text-[#D4AF37]">CTA Block: Storefront &amp; Direct Wholesale Supply</p>
                <p>Call: <a href="tel:+919930996570" className="underline font-bold hover:text-[#D4AF37]">+91 99309 96570</a> | WhatsApp: <a href="https://wa.me/919930282855" target="_blank" rel="noopener noreferrer" className="underline font-bold text-green-400 hover:text-green-300">+91 99302 82855</a></p>
                <p className="text-xs text-white/70">Address: 20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi, Mumbai, Maharashtra 400002</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+919930996570"
                  className="px-5 py-3 rounded-xl bg-white text-[#1A3C2F] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37] hover:text-white transition-all shadow-md flex items-center gap-2"
                >
                  <Phone size={14} /> Call Now
                </a>
                <a
                  href="https://wa.me/919930282855?text=Hi%2C%20I%20am%20in%20Mumbai%20and%20looking%20for%20pure%20essential%20oils."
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
            src="/images/soham-enterprises-essential-oil-supplier-mumbai.webp"
            alt="Amber glass bottles of pure essential oils at Soham Enterprises in Kalbadevi, Mumbai"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6 md:p-10">
            <p className="text-white text-sm md:text-lg font-serif">
              Trusted Essential Oils &amp; Botanical Extracts • Kalbadevi, South Mumbai Storefront
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="border-b border-[#D4AF37]/30 pb-4 mb-8">
          <h2 className="text-2xl md:text-4xl font-serif text-[#1A3C2F]">
            Our Essential Oil &amp; Fragrance Supply Services in Mumbai
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg md:text-xl font-serif text-[#1A3C2F] mb-3 flex items-start gap-2">
              <span className="text-[#D4AF37] font-bold">1.</span> Bulk &amp; Wholesale Essential Oils for B2B Buyers
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              We supply essential oils in wholesale and bulk quantities for soap makers, scented candle manufacturers, skincare and cosmetic brands, spas, and resellers across Mumbai. COA, GC-MS, and SDS/MSDS product documents are available on request so your finished formulations maintain consistent performance from run to run.
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg md:text-xl font-serif text-[#1A3C2F] mb-3 flex items-start gap-2">
              <span className="text-[#D4AF37] font-bold">2.</span> Single-Origin &amp; Classic Pure Essential Oils
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Our core catalogue covers high-demand botanical oils used across personal care, home fragrance, and wellness applications, including Lavender Essential Oil, Eucalyptus Essential Oil, Lemongrass Essential Oil, Peppermint &amp; Rosemary Essential Oils, and Lemon &amp; Citrus Aroma Compounds.
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg md:text-xl font-serif text-[#1A3C2F] mb-3 flex items-start gap-2">
              <span className="text-[#D4AF37] font-bold">3.</span> Perfume Raw Materials, Candle &amp; Air Freshener Fragrances
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Beyond pure essential oils, Soham Enterprises supplies dedicated fragrance oils for candles, reed diffuser oil refills, natural room sprays, car fragrances, and commercial air freshener production.
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg md:text-xl font-serif text-[#1A3C2F] mb-3 flex items-start gap-2">
              <span className="text-[#D4AF37] font-bold">4.</span> Carrier Oils &amp; Custom Essential Oil Blending
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              We stock carrier oils suitable for massage therapy and topical dilution, alongside custom essential oil blending support and roll-on formats for wellness practitioners and boutique brands.
            </p>
          </div>
        </div>
      </section>

      {/* Solving Sourcing Challenges & Image */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl md:text-4xl font-serif text-[#1A3C2F] mb-6">
              Solving Sourcing Challenges for Mumbai Formulators &amp; Buyers
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A3C2F] text-base mb-1">Batch-to-Batch Consistency</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Cosmetic and candle brands cannot afford sudden shifts in scent strength or viscosity. We focus on steady quality across repeat orders.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A3C2F] text-base mb-1">In-Person Aroma Evaluation Before Buying</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Unlike anonymous online portals, our Kalbadevi location allows Mumbai buyers to inspect oils in person and get direct guidance from owner Mr. Bhosale before committing to larger volumes.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A3C2F] text-base mb-1">Flexible Order Scales</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    From startup founders testing small-batch recipes to established businesses restocking wholesale raw materials, we support both retail and commercial requirements at competitive Mumbai wholesale pricing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-80 md:h-[420px] rounded-3xl overflow-hidden shadow-lg border border-stone-200">
            <Image
              src="/images/bulk-wholesale-essential-oils-kalbadevi-mumbai.webp"
              alt="Wholesale essential oil containers and raw materials supplied by Soham Enterprises Mumbai"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Why Mumbai Businesses Choose Soham Enterprises */}
      <section className="bg-[#1A3C2F] text-[#FDFCF8] py-16 my-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] text-xs">Proven Heritage &amp; Trust</span>
            <h2 className="text-3xl md:text-4xl font-serif mt-2 text-white">
              Why Mumbai Businesses Choose Soham Enterprises
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
              <ShieldCheck className="text-[#D4AF37] mb-4" size={28} />
              <h3 className="font-bold text-white text-base mb-2">12+ Years in South Mumbai Hub</h3>
              <p className="text-white/70 text-xs leading-relaxed">
                Established in June 2014 on Old Hanuman Lane, Kalbadevi, right next to the historic Princess Street trading district.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
              <Star className="text-[#D4AF37] mb-4 fill-[#D4AF37]" size={28} />
              <h3 className="font-bold text-white text-base mb-2">5.0-Star Google Rating (26 Reviews)</h3>
              <p className="text-white/70 text-xs leading-relaxed">
                Consistently rated 5/5 by Mumbai business owners, formulators, and individual buyers for oil purity, fair pricing, and responsive guidance.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
              <Sparkles className="text-[#D4AF37] mb-4" size={28} />
              <h3 className="font-bold text-white text-base mb-2">Hands-On Product Guidance</h3>
              <p className="text-white/70 text-xs leading-relaxed">
                Direct assistance in selecting the right oil grade or fragrance compound for candles, soaps, cosmetics, diffusers, or car fresheners.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
              <Phone className="text-[#D4AF37] mb-4" size={28} />
              <h3 className="font-bold text-white text-base mb-2">Direct Ordering via Call or WhatsApp</h3>
              <p className="text-white/70 text-xs leading-relaxed">
                Fast quotes, stock checks, and order coordination without intermediary markups.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Coverage Across Mumbai & Internal Linking */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-stone-50 border border-stone-200 rounded-3xl p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F] mb-4">
            Service Coverage Across Mumbai
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
            Our storefront is centrally located in <strong>South Mumbai (400002)</strong>, making walk-in pickups convenient from Marine Lines, Charni Road, Masjid Bunder, CST, Fort, Lower Parel, and Worli. For buyers unable to visit Kalbadevi during business hours, we coordinate dispatch and supply across South &amp; Central Mumbai (Kalbadevi, Zaveri Bazaar, Princess Street, Crawford Market, Dadar, Prabhadevi, Sion, Kurla, Chembur), Western Suburbs (Bandra, Santacruz, Andheri, Jogeshwari, Goregaon, Malad, Kandivali, Borivali), and Eastern Suburbs &amp; Extended MMR (Ghatkopar, Powai, Mulund, Bhandup, our dedicated{" "}
            <Link
              href="/essential-oil-supplier-thane"
              className="text-[#D4AF37] font-semibold underline hover:text-[#1A3C2F] transition-colors"
            >
              bulk essential oil supply in Thane, Maharashtra
            </Link>{" "}
            along with regular{" "}
            <Link
              href="/essential-oil-supplier-navi-mumbai"
              className="text-[#D4AF37] font-semibold underline hover:text-[#1A3C2F] transition-colors"
            >
              bulk essential oil supply in Navi Mumbai and Taloja MIDC
            </Link>).
          </p>
          <div className="flex flex-wrap gap-4 pt-4 border-t border-stone-200">
            <Link
              href="/essential-oil-supplier-thane"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1A3C2F] hover:text-[#D4AF37] uppercase tracking-wider transition-colors"
            >
              Explore Thane Supply Hub <ArrowRight size={16} />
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

      {/* Heritage Section with Storefront Image */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-80 md:h-96 rounded-3xl overflow-hidden shadow-lg border border-stone-200 order-2 lg:order-1">
            <Image
              src="/images/soham-enterprises-old-hanuman-lane-kalbadevi.webp"
              alt="Soham Enterprises essential oil store on Old Hanuman Lane, Kalbadevi, Mumbai"
              fill
              className="object-cover"
            />
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F] mb-6">
              Rooted in Kalbadevi &amp; Princess Street’s Fragrance Trading Heritage
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm md:text-base font-light">
              Kalbadevi and the adjacent Princess Street (Shamaldas Gandhi Marg) corridor have long served as Mumbai’s primary commercial hub for essential oils, perfumery compounds, and botanical raw materials. Positioned on Old Hanuman Lane (2nd Floor, near K M Chavan Tailor)—a short walk from Marine Lines and Masjid Bunder railway stations—Soham Enterprises connects local artisans, D2C beauty startups, and commercial buyers directly with reliable essential oil stock in the heart of Mumbai’s wholesale market.
            </p>
          </div>
        </div>
      </section>

      {/* Verified Customer Reviews */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} className="text-[#D4AF37] fill-[#D4AF37]" />
            ))}
          </div>
          <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F]">
            Verified Customer Reviews (5.0/5 Stars on Google)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <p className="text-gray-700 italic mb-4 text-sm leading-relaxed">
              &quot;Bhosale Sir the owner of Soham Enterprises, is well known and helps us to get fragrance for our business be it car fragrance, candle or any other business.&quot;
            </p>
            <p className="text-xs font-bold text-[#1A3C2F] uppercase tracking-wider">— Shrikant Landage (5/5)</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <p className="text-gray-700 italic mb-4 text-sm leading-relaxed">
              &quot;Highly satisfied with Soham Enterprises. Best supplier for bulk essential oils with consistent quality and professional service.&quot;
            </p>
            <p className="text-xs font-bold text-[#1A3C2F] uppercase tracking-wider">— Sam Joshi (5/5)</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <p className="text-gray-700 italic mb-4 text-sm leading-relaxed">
              &quot;Quality of any kind of their products is superb. I, self only build robust trust in market by using their raw materials.&quot;
            </p>
            <p className="text-xs font-bold text-[#1A3C2F] uppercase tracking-wider">— samadhan salunkhe (5/5)</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <p className="text-gray-700 italic mb-4 text-sm leading-relaxed">
              &quot;Excellent quality of various oils. Mr. Bhosale the owner of this shop is very helpful. Cost r oils very affordable.&quot;
            </p>
            <p className="text-xs font-bold text-[#1A3C2F] uppercase tracking-wider">— Madhavi Rokade (5/5)</p>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F]">
            Frequently Asked Questions (Mumbai Page)
          </h2>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
              <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
              Where is Soham Enterprises located in Mumbai?
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed pl-6">
              Our store is located at 20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi, Mumbai, Maharashtra 400002, close to Princess Street and Zaveri Bazaar.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
              <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
              What are your store timings in Kalbadevi?
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed pl-6">
              We are open Monday to Saturday from 11:30 AM to 6:00 PM, and closed on Sundays. Calling or messaging on WhatsApp before visiting is recommended for bulk enquiries.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
              <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
              Do you supply essential oils in bulk for candle, soap, and cosmetic manufacturing?
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed pl-6">
              Yes. We supply pure essential oils, carrier oils, candle fragrance oils, and perfume raw materials for small-batch makers, spas, resellers, and commercial manufacturers across Mumbai.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
              <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
              Which essential oils are available at Soham Enterprises?
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed pl-6">
              We stock classic and high-demand oils including Lavender, Eucalyptus, Lemongrass, Peppermint, Rosemary, and Lemon essential oils, alongside carrier oils, aromatherapy blends, roll-ons, and diffuser fragrances.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
              <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
              Can I visit the shop in Mumbai to check oil fragrances before placing an order?
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed pl-6">
              Yes. You can visit our Kalbadevi location during working hours (11:30 AM – 6:00 PM, Mon–Sat) to discuss your application requirements and evaluate products in person.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
              <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
              How can I get a price list or place an order?
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed pl-6">
              You can call us directly at +91 99309 96570 or message us on WhatsApp at +91 99302 82855 with the oils and quantities you need.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 lg:px-6 mt-12">
        <div className="bg-[#F5F5F0] border border-stone-200 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-stone-700">
            Ordering for delivery outside Mumbai? Explore our Pan-India wholesale supply options.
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
