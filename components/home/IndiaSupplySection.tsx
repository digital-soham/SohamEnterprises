import Link from "next/link";
import { ArrowRight, Truck } from "lucide-react";

export function IndiaSupplySection() {
  return (
    <section className="py-16 bg-[#1A3C2F] text-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-4 border border-[#D4AF37]/30">
          <Truck size={14} />
          <span>Pan-India Dispatch</span>
        </div>
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
          Supplying businesses across India
        </h2>
        <p className="text-white/80 text-base md:text-lg font-light max-w-2xl mx-auto leading-relaxed mb-8">
          We dispatch from Mumbai to candle makers, soap manufacturers, cosmetic brands, spas and
          distributors across India. Available in 100 ml to 25 kg drums with courier or transport
          delivery and GST invoicing.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/essential-oil-wholesale-supplier-india"
            className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#1A3C2F] px-7 py-4 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors shadow-lg"
          >
            <span>Wholesale supply in India</span>
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/essential-oils-for-cosmetic-manufacturers"
            className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-4 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-[#1A3C2F] transition-colors"
          >
            <span>Cosmetic Manufacturers</span>
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/essential-oils-for-spa-and-salon"
            className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-4 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-[#1A3C2F] transition-colors"
          >
            <span>Spa and Salon</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
