import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Phone, MessageSquare, MapPin, Clock, Star, CheckCircle2, ShieldCheck, Sparkles, HelpCircle, ArrowRight, Factory } from "lucide-react";

export const metadata: Metadata = {
  title: {
    absolute: "Essential Oil Supplier in Navi Mumbai | Soham Enterprises",
  },
  description: "Bulk & pure essential oil supplier serving Navi Mumbai, Turbhe, Rabale & Taloja MIDC. Source lavender, eucalyptus & candle fragrance oils from Mumbai.",
  alternates: {
    canonical: "https://sohamenterprises.vercel.app/essential-oil-supplier-navi-mumbai",
  },
  openGraph: {
    title: "Essential Oil Supplier in Navi Mumbai | Soham Enterprises",
    description: "Bulk & pure essential oil supplier serving Navi Mumbai, Turbhe, Rabale & Taloja MIDC. Source lavender, eucalyptus & candle fragrance oils from Mumbai.",
    url: "https://sohamenterprises.vercel.app/essential-oil-supplier-navi-mumbai",
    siteName: "Soham Enterprises",
    images: [
      {
        url: "/images/essential-oil-supplier-navi-mumbai-soham-enterprises.webp",
        width: 1200,
        height: 800,
        alt: "Pure essential oils and bulk fragrance raw materials supplied to Navi Mumbai by Soham Enterprises",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Essential Oil Supplier in Navi Mumbai | Soham Enterprises",
    description: "Bulk & pure essential oil supplier serving Navi Mumbai, Turbhe, Rabale & Taloja MIDC. Source lavender, eucalyptus & candle fragrance oils from Mumbai.",
    images: ["/images/essential-oil-supplier-navi-mumbai-soham-enterprises.webp"],
  },
};

const naviMumbaiJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Store",
      "@id": "https://sohamenterprises.vercel.app/#organization",
      "name": "Soham Enterprises",
      "url": "https://sohamenterprises.vercel.app/essential-oil-supplier-navi-mumbai",
      "telephone": "+919930996570",
      "foundingDate": "2014-06-03",
      "description": "Supplier of 100% pure essential oils, carrier oils, candle fragrance oils, and perfume raw materials serving manufacturers, spas, and businesses in Navi Mumbai, Turbhe, Rabale, and Taloja MIDC from Kalbadevi, Mumbai.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi",
        "addressLocality": "Mumbai",
        "addressRegion": "Maharashtra",
        "postalCode": "400002",
        "addressCountry": "IN"
      },
      "areaServed": [
        { "@type": "City", "name": "Navi Mumbai" },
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
          "name": "Where is Soham Enterprises located, and do you have a branch in Navi Mumbai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our physical storefront and dispatch hub is located at 20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi, Mumbai 400002. While we do not operate a separate branch in Navi Mumbai, we regularly supply businesses across Vashi, Turbhe, Rabale, Taloja MIDC, and Panvel via direct dispatch and store pickup."
          }
        },
        {
          "@type": "Question",
          "name": "Can manufacturers in Turbhe, Rabale, or Taloja MIDC order essential oils in bulk?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We supply 100% pure essential oils, carrier oils, candle fragrance oils, and air freshener compounds in both sample sizes and bulk wholesale quantities for commercial manufacturers, contract formulators, and small businesses."
          }
        },
        {
          "@type": "Question",
          "name": "How do I get a wholesale quote or place an order from Navi Mumbai?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Message your required oil names and quantities on WhatsApp at +91 99302 82855 or call +91 99309 96570 Monday to Saturday between 11:30 AM and 6:00 PM."
          }
        },
        {
          "@type": "Question",
          "name": "Can I visit your store from Navi Mumbai to test fragrances in person?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. You can reach our Kalbadevi store easily via Harbour Line trains to Masjid Bunder/CSMT or by road via the Eastern Freeway / Atal Setu. We are open Monday to Saturday, 11:30 AM – 6:00 PM."
          }
        }
      ]
    }
  ]
};

export default function NaviMumbaiLocationPage() {
  return (
    <main className="min-h-screen bg-[#FDFCF8] text-[#1A3C2F] pt-24 pb-20">
      {/* Inject Structured Data Schema directly in SSR HTML */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(naviMumbaiJsonLd) }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-6 py-4 text-xs tracking-wider uppercase text-gray-500">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
          </li>
          <li className="text-gray-400">/</li>
          <li className="text-[#1A3C2F] font-bold" aria-current="page">Navi Mumbai Location Hub</li>
        </ol>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-4 pb-12">
        <div className="bg-[#1A3C2F] text-[#FDFCF8] rounded-3xl p-8 md:p-14 relative overflow-hidden shadow-2xl border border-[#D4AF37]/30">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-6">
              <Sparkles size={14} /> Turbhe • Rabale • Taloja MIDC • Vashi Supply Hub
            </div>

            {/* Exact H1 Hierarchy */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif leading-tight mb-6 text-white">
              Bulk &amp; Pure Essential Oil Supplier Serving Navi Mumbai
            </h1>

            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-6 font-light">
              For contract manufacturers, personal care startups, scented candle studios, and wellness centres in Navi Mumbai, sourcing consistent aromatic raw materials without intermediary markups is critical to keeping production costs predictable. Soham Enterprises supplies 100% pure essential oils, carrier oils, and fragrance compounds directly to buyers across Navi Mumbai from our established storefront in Kalbadevi, Mumbai (400002).
            </p>

            <p className="text-white/80 text-base md:text-lg leading-relaxed mb-8 font-light">
              Operating since 2014 in South Mumbai’s primary fragrance and chemical trading district, we support everything from small-batch R&amp;D trials in Vashi and Kharghar to recurring wholesale requirements across the Turbhe–Rabale–Taloja industrial belt.
            </p>

            {/* CTA Block */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1 text-sm text-white/90">
                <p className="font-bold text-[#D4AF37]">CTA Block: Storefront &amp; Direct Wholesale Supply</p>
                <p>Call: <a href="tel:+919930996570" className="underline font-bold hover:text-[#D4AF37]">+91 99309 96570</a> | WhatsApp: <a href="https://wa.me/919930282855" target="_blank" rel="noopener noreferrer" className="underline font-bold text-green-400 hover:text-green-300">+91 99302 82855</a></p>
                <p className="text-xs text-white/70">Storefront &amp; Dispatch Hub: 20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi, Mumbai 400002</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href="tel:+919930996570"
                  className="px-5 py-3 rounded-xl bg-white text-[#1A3C2F] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37] hover:text-white transition-all shadow-md flex items-center gap-2"
                >
                  <Phone size={14} /> Call Now
                </a>
                <a
                  href="https://wa.me/919930282855?text=Hi%2C%20I%20am%20in%20Navi%20Mumbai%20and%20looking%20for%20bulk%20essential%20oils."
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
            src="/images/essential-oil-supplier-navi-mumbai-soham-enterprises.webp"
            alt="Pure essential oils and bulk fragrance raw materials supplied to Navi Mumbai by Soham Enterprises"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6 md:p-10">
            <p className="text-white text-sm md:text-lg font-serif">
              Pure Essential Oils &amp; Bulk Fragrance Raw Materials • Fast Dispatch to Navi Mumbai &amp; MIDC Belts
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="border-b border-[#D4AF37]/30 pb-4 mb-8">
          <h2 className="text-2xl md:text-4xl font-serif text-[#1A3C2F]">
            Essential Oils &amp; Fragrance Raw Materials Supplied to Navi Mumbai
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg md:text-xl font-serif text-[#1A3C2F] mb-3 flex items-start gap-2">
              <span className="text-[#D4AF37] font-bold">1.</span> Bulk Pure Essential Oils for Industrial &amp; Cosmetic Manufacturing
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              We supply botanical essential oils suited for personal care, home-care, and formulation units across Navi Mumbai, including Lemongrass &amp; Lemon Essential Oils (surface cleaners, natural floor liquids, diffusers, handmade soaps), Eucalyptus &amp; Peppermint Essential Oils (balms, haircare products, lip balms, spa steam blends), and Lavender &amp; Rosemary Essential Oils (skincare lines, cold-process soaps, scalp care formulations).
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg md:text-xl font-serif text-[#1A3C2F] mb-3 flex items-start gap-2">
              <span className="text-[#D4AF37] font-bold">2.</span> Candle Fragrance Oils, Diffuser Refills &amp; Air Freshener Compounds
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Navi Mumbai’s home-fragrance makers, gifting businesses, and hospitality suppliers rely on steady scent throw. We stock dedicated candle fragrance oils, reed diffuser oil refills, natural room spray bases, and car perfume fragrances compatible with soy wax, paraffin, and liquid diffuser formulations.
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl border border-stone-200 shadow-sm hover:shadow-md transition-shadow">
            <h3 className="text-lg md:text-xl font-serif text-[#1A3C2F] mb-3 flex items-start gap-2">
              <span className="text-[#D4AF37] font-bold">3.</span> Carrier Oils &amp; Custom Essential Oil Blending
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              For spas, wellness centres, and boutique skincare labels in Vashi, Nerul, and Seawoods, we supply carrier oils for massage and topical dilution, custom essential oil blending assistance, and ready-to-fill aromatherapy roll-ons.
            </p>
          </div>
        </div>
      </section>

      {/* Solving Sourcing Challenges & Industrial Section Image */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl md:text-4xl font-serif text-[#1A3C2F] mb-6">
              Solving Raw Material Sourcing Challenges for Navi Mumbai Businesses
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A3C2F] text-base mb-1">Direct Wholesale Market Access</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Instead of paying layered distributor margins, Navi Mumbai buyers source directly from an established Kalbadevi supplier with transparent retail and bulk pricing.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A3C2F] text-base mb-1">Uniform Batch Quality for Repeat Production</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    When scaling a soap, skincare, or home-care SKU, fragrance consistency matters. COA, GC-MS, and SDS/MSDS product documents are available on request so repeat orders match your approved sample.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] flex items-center justify-center shrink-0 mt-1">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1A3C2F] text-base mb-1">Sample Testing Before Bulk Orders</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Order smaller trial packs via WhatsApp first—or take a direct Harbour Line train from Vashi, Nerul, or Panvel to CSMT/Masjid Bunder to inspect fragrances in person with owner Mr. Bhosale before committing to bulk volumes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-80 md:h-[420px] rounded-3xl overflow-hidden shadow-lg border border-stone-200">
            <Image
              src="/images/bulk-essential-oils-turbhe-taloja-midc-navi-mumbai.webp"
              alt="Wholesale lemongrass, eucalyptus, and candle fragrance oils for Navi Mumbai manufacturers"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Why Navi Mumbai Buyers Choose Soham Enterprises */}
      <section className="bg-[#1A3C2F] text-[#FDFCF8] py-16 my-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[#D4AF37] font-bold uppercase tracking-[0.2em] text-xs">Direct Supply &amp; Partnership</span>
            <h2 className="text-3xl md:text-4xl font-serif mt-2 text-white">
              Why Navi Mumbai Buyers Choose Soham Enterprises
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl">
              <ShieldCheck className="text-[#D4AF37] mb-4" size={28} />
              <h3 className="font-bold text-white text-base mb-2">12+ Years of Wholesale &amp; Retail Experience</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Established in June 2014 on Old Hanuman Lane, Kalbadevi, serving manufacturers, resellers, and formulators across the Mumbai Metropolitan Region.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl">
              <Star className="text-[#D4AF37] mb-4 fill-[#D4AF37]" size={28} />
              <h3 className="font-bold text-white text-base mb-2">5.0-Star Google Rating (26 Verified Reviews)</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Trusted by business owners and formulators for genuine oil quality, fair pricing, and practical guidance on selecting the right grade.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-2xl">
              <Phone className="text-[#D4AF37] mb-4" size={28} />
              <h3 className="font-bold text-white text-base mb-2">Fast Quote &amp; Dispatch Coordination</h3>
              <p className="text-white/70 text-sm leading-relaxed">
                Direct communication via phone (+91 99309 96570) or WhatsApp (+91 99302 82855) for immediate stock checks and dispatch scheduling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Navi Mumbai Industrial & Commercial Coverage */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-stone-50 border border-stone-200 rounded-3xl p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F] mb-4">
            Navi Mumbai Industrial &amp; Commercial Coverage
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            We coordinate prompt dispatch and courier delivery from Kalbadevi across all major nodes and industrial estates in Navi Mumbai, including <strong>Industrial &amp; MIDC Corridors</strong> (Turbhe MIDC, Rabale MIDC, Mahape / Millennium Business Park, Pawne, TTC Industrial Area, and Taloja MIDC), <strong>Commercial &amp; Retail Nodes</strong> (Vashi, Sanpada, Juinagar, Nerul, Seawoods, CBD Belapur, Kharghar, Kamothe, Kalamboli, and Panvel), and <strong>Connecting Hubs</strong> (Airoli, Ghansoli, Kopar Khairane, and Ulwe).
          </p>
        </div>
      </section>

      {/* Seamless Connectivity Between Kalbadevi and Navi Mumbai (with internal links) */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white border border-[#D4AF37]/30 rounded-3xl p-8 md:p-12 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F] mb-4">
            Seamless Connectivity Between Kalbadevi and Navi Mumbai
          </h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base mb-6">
            Navi Mumbai’s manufacturing units and D2C brands enjoy direct connectivity to South Mumbai’s historic Kalbadevi–Princess Street aromatic market via the Atal Setu (MTHL), Eastern Freeway, and Harbour Line rail network. Whether you need courier delivery straight to your Turbhe or Taloja unit or prefer an in-person fragrance check at our{" "}
            <Link
              href="/essential-oil-supplier-mumbai"
              className="text-[#D4AF37] font-semibold underline hover:text-[#1A3C2F] transition-colors"
            >
              Kalbadevi wholesale essential oil store in Mumbai
            </Link>{" "}
            at 20/24 Old Hanuman Lane (2nd Floor, near K M Chavan Tailor) during our Monday–Saturday hours (11:30 AM – 6:00 PM), Soham Enterprises keeps your supply chain simple. We also support regional supply across the MMR including our{" "}
            <Link
              href="/essential-oil-supplier-thane"
              className="text-[#D4AF37] font-semibold underline hover:text-[#1A3C2F] transition-colors"
            >
              bulk essential oil supply in Thane, Maharashtra
            </Link>.
          </p>

          <div className="flex flex-wrap gap-4 pt-4 border-t border-stone-100">
            <Link
              href="/essential-oil-supplier-mumbai"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1A3C2F] hover:text-[#D4AF37] uppercase tracking-wider transition-colors"
            >
              Explore Mumbai Location Details <ArrowRight size={16} />
            </Link>
            <Link
              href="/essential-oil-supplier-thane"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1A3C2F] hover:text-[#D4AF37] uppercase tracking-wider transition-colors"
            >
              Explore Thane Supply Hub <ArrowRight size={16} />
            </Link>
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
              &quot;Excellent experience with this essential oil supplier! The quality of the oils is impressive, with great fragrance, purity, and consistency. The products are well-packaged, and the service is professional and reliable.&quot;
            </p>
            <p className="text-xs font-bold text-[#1A3C2F] uppercase tracking-wider">— Prithvi Shah (5/5)</p>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-serif text-[#1A3C2F]">
            Frequently Asked Questions for Navi Mumbai Buyers
          </h2>
        </div>

        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
              <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
              Where is Soham Enterprises located, and do you have a branch in Navi Mumbai?
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed pl-6">
              Our physical storefront and dispatch hub is located at 20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi, Mumbai 400002. While we do not operate a separate branch in Navi Mumbai, we regularly supply businesses across Vashi, Turbhe, Rabale, Taloja MIDC, and Panvel via direct dispatch and store pickup.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
              <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
              Can manufacturers in Turbhe, Rabale, or Taloja MIDC order essential oils in bulk?
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed pl-6">
              Yes. We supply 100% pure essential oils, carrier oils, candle fragrance oils, and air freshener compounds in both sample sizes and bulk wholesale quantities for commercial manufacturers, contract formulators, and small businesses.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
              <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
              How do I get a wholesale quote or place an order from Navi Mumbai?
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed pl-6">
              Message your required oil names and quantities on WhatsApp at +91 99302 82855 or call +91 99309 96570 Monday to Saturday between 11:30 AM and 6:00 PM.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
            <h3 className="font-bold text-[#1A3C2F] text-base mb-2 flex items-start gap-2">
              <HelpCircle size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
              Can I visit your store from Navi Mumbai to test fragrances in person?
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed pl-6">
              Yes. You can reach our Kalbadevi store easily via Harbour Line trains to Masjid Bunder/CSMT or by road via the Eastern Freeway / Atal Setu. We are open Monday to Saturday, 11:30 AM – 6:00 PM.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 lg:px-6 mt-12">
        <div className="bg-[#F5F5F0] border border-stone-200 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-stone-700">
            Ordering for delivery outside Navi Mumbai? Explore our Pan-India wholesale supply options.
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
