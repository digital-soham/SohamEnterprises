import Link from "next/link";
import { ArrowRight, Sparkles, Building2, Truck, Factory } from "lucide-react";

export function LocationHub() {
  return (
    <section className="py-16 bg-[#FDFCF8] border-y border-[#D4AF37]/20 relative overflow-hidden" id="locations">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles size={14} /> Regional Wholesale &amp; Retail Supply Hubs
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-[#1A3C2F]">
            Dedicated Location Hubs
          </h2>
          <p className="text-gray-600 text-sm md:text-base mt-2 font-light">
            Whether visiting our historic South Mumbai storefront in person or arranging bulk courier delivery to your workshop in Thane or industrial units across Navi Mumbai, explore our regional supply hubs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {/* Mumbai Location Card */}
          <div className="bg-white rounded-3xl p-7 border border-stone-200 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#1A3C2F] text-[#D4AF37] flex items-center justify-center mb-5 shadow-md">
                <Building2 size={24} />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">South Mumbai • Storefront &amp; Pickup</span>
              <h3 className="text-xl font-serif text-[#1A3C2F] mt-2 mb-3">
                <Link
                  href="/essential-oil-supplier-mumbai"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Essential Oil Supplier in Mumbai
                </Link>
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 font-light">
                Direct wholesale and retail supply operating from Old Hanuman Lane in Kalbadevi, near Princess Street and Zaveri Bazaar. Pure essential oils, carrier oils, and fragrance compounds for Mumbai makers.
              </p>
            </div>
            <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
              <span className="text-xs text-stone-500 font-medium">Kalbadevi, Mumbai 400002</span>
              <Link
                href="/essential-oil-supplier-mumbai"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#1A3C2F] group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all"
              >
                <span>Visit Mumbai Hub</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Thane Location Card */}
          <div className="bg-white rounded-3xl p-7 border border-stone-200 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#1A3C2F] text-[#D4AF37] flex items-center justify-center mb-5 shadow-md">
                <Truck size={24} />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">Thane &amp; MMR • B2B &amp; Direct Dispatch</span>
              <h3 className="text-xl font-serif text-[#1A3C2F] mt-2 mb-3">
                <Link
                  href="/essential-oil-supplier-thane"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Essential Oil Supplier Serving Thane
                </Link>
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 font-light">
                Supplying candle makers, soap formulators, cosmetic businesses, and spas across Thane West, Wagle Estate, Ghodbunder Road, and the Thane–Bhiwandi belt with oils at wholesale rates.
              </p>
            </div>
            <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
              <span className="text-xs text-stone-500 font-medium">Serving Thane &amp; MMR</span>
              <Link
                href="/essential-oil-supplier-thane"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#1A3C2F] group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all"
              >
                <span>Visit Thane Hub</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Navi Mumbai Location Card */}
          <div className="bg-white rounded-3xl p-7 border border-stone-200 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#1A3C2F] text-[#D4AF37] flex items-center justify-center mb-5 shadow-md">
                <Factory size={24} />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">Navi Mumbai • Industrial &amp; MIDC Supply</span>
              <h3 className="text-xl font-serif text-[#1A3C2F] mt-2 mb-3">
                <Link
                  href="/essential-oil-supplier-navi-mumbai"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Essential Oil Supplier in Navi Mumbai
                </Link>
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 font-light">
                Bulk pure essential oils, carrier oils, and fragrance compounds supplied to contract manufacturers, soap studios, and cosmetic units across Vashi, Turbhe, Rabale, and Taloja MIDC.
              </p>
            </div>
            <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
              <span className="text-xs text-stone-500 font-medium">Turbhe, Rabale &amp; Taloja</span>
              <Link
                href="/essential-oil-supplier-navi-mumbai"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#1A3C2F] group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all"
              >
                <span>Visit Navi Mumbai Hub</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Palghar Location Card */}
          <div className="bg-white rounded-3xl p-7 border border-stone-200 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#1A3C2F] text-[#D4AF37] flex items-center justify-center mb-5 shadow-md">
                <Truck size={24} />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#D4AF37]">Palghar • Boisar &amp; Tarapur MIDC</span>
              <h3 className="text-xl font-serif text-[#1A3C2F] mt-2 mb-3">
                <Link
                  href="/essential-oil-supplier-palghar"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  Essential Oil Supplier Serving Palghar
                </Link>
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 font-light">
                Source oils and fragrance compounds for workshops in Boisar and production units in Tarapur MIDC. Ask for sample packs, batch documents and freight from Mumbai.
              </p>
            </div>
            <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
              <span className="text-xs text-stone-500 font-medium">Palghar &amp; Tarapur MIDC</span>
              <Link
                href="/essential-oil-supplier-palghar"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#1A3C2F] group-hover:text-[#D4AF37] group-hover:translate-x-1 transition-all"
              >
                <span>Explore Palghar and Boisar supply options</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
