"use client";

import { Flame, Sparkles, ShoppingBag, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { getWhatsAppUrl } from "@/lib/contact";
import { toast } from "sonner";

const fragranceItems = [
  {
    name: "Candle-Tested Fragrance Oils (Soy & Paraffin)",
    useCase: "Woody, Vanilla, Amber, Floral & Festive Blends",
    notes: "Data sheet with flash point & recommended max load available on request.",
    defaultPack: "1 kg",
  },
  {
    name: "Cold-Process & Melt-and-Pour Soap Fragrances",
    useCase: "Skin-safe IFRA-compliant soap & body-wash accords",
    notes: "Available in 100 ml sample, 500 ml, 1 kg, 5 kg carboy, and 25 kg drum.",
    defaultPack: "1 kg",
  },
  {
    name: "Car Freshener, Reed Diffuser & Agarbatti Compounds",
    useCase: "High-projection industrial & home-care fragrance oils",
    notes: "Bulk trade supply from Kalbadevi, Mumbai with pan-India dispatch.",
    defaultPack: "5 kg Carboy",
  },
];

export function FragranceAndSampleSection() {
  const { addToCart } = useCart();

  const handleAddItem = (name: string, packSize: string, category: string) => {
    addToCart(
      {
        id: name,
        name,
        category,
        packSize,
        price: "Quote on Request",
      },
      true
    );
    toast.success(`${name} (${packSize}) added to Quote Bag`);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-8 py-14 border-t border-stone-200/80">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {/* Fragrance Oils Catalog Block */}
        <div className="lg:col-span-2 bg-white border border-stone-200 rounded-3xl p-6 md:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-widest mb-2">
            <Flame size={15} />
            <span>Fragrance Oils Catalog</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-[#1A3C2F] mb-2">
            B2B Fragrance Oils for Candles, Soaps &amp; Diffusers
          </h2>
          <p className="text-sm text-stone-600 mb-6 font-light">
            Alongside our 80 botanical oils and aroma chemicals, we supply candle-tested and
            soap-grade fragrance oils from Kalbadevi, Mumbai in 100 ml to 25 kg drums.
          </p>

          <div className="space-y-4">
            {fragranceItems.map((item) => (
              <div
                key={item.name}
                className="p-4 rounded-2xl bg-[#FDFCF8] border border-stone-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-serif font-bold text-base text-[#1A3C2F]">{item.name}</h3>
                  <p className="text-xs font-semibold text-[#D4AF37] mt-0.5">{item.useCase}</p>
                  <p className="text-xs text-stone-600 mt-1">{item.notes}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleAddItem(item.name, item.defaultPack, "Fragrance Oil")}
                  className="shrink-0 inline-flex items-center justify-center gap-1.5 bg-[#1A3C2F] text-white px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#1A3C2F] transition-colors cursor-pointer"
                >
                  <ShoppingBag size={14} />
                  <span>Add to Quote Bag</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 5-Pack Sample Discovery Kit */}
        <div className="bg-[#1A3C2F] text-white rounded-3xl p-6 md:p-8 flex flex-col justify-between shadow-xl border border-[#D4AF37]/30">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest mb-4">
              <Sparkles size={12} />
              <span>R&amp;D Trial Pack</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-white mb-3">
              5-Pack Sample Discovery Kit (5 × 100 ml)
            </h3>
            <p className="text-sm text-white/80 font-light leading-relaxed mb-5">
              Evaluate five essential oils or candle/soap fragrance oils in your own wax, soap
              base, or formulation before committing to 5 kg or 25 kg drums. Paid samples; pricing
              depends on selected oils.
            </p>
            <ul className="space-y-2 text-xs text-white/85 mb-6">
              <li>• Choose any 5 oils (100 ml each)</li>
              <li>• COA, GC-MS &amp; SDS/MSDS available on request</li>
              <li>• Pan-India courier dispatch &amp; GST invoice</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() =>
                handleAddItem(
                  "5-Pack Sample Discovery Kit (5 x 100 ml)",
                  "100 ml (Sample)",
                  "Sample Kit"
                )
              }
              className="w-full bg-[#D4AF37] text-[#1A3C2F] py-3.5 px-5 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag size={15} />
              <span>Add 5-Pack Kit to Quote Bag</span>
            </button>
            <a
              href={getWhatsAppUrl(
                "Hi Soham Enterprises, I would like to order a 5-Pack Sample Discovery Kit (5 x 100 ml). Please share pricing for my selected oils."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#25D366] text-white py-3.5 px-5 rounded-xl font-bold uppercase tracking-wider text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <MessageCircle size={15} />
              <span>Order Kit on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
