"use client";

import { useState } from "react";
import { ShoppingBag, MessageCircle, Phone } from "lucide-react";
import { useCart, PACK_SIZES } from "@/context/CartContext";
import { getWhatsAppUrl, PHONE_DISPLAY, TEL_HREF } from "@/lib/contact";
import { toast } from "sonner";

interface ProductQuoteActionsProps {
  productName: string;
  productImage?: string;
  category?: string;
}

export function ProductQuoteActions({
  productName,
  productImage,
  category,
}: ProductQuoteActionsProps) {
  const { addToCart } = useCart();
  const [selectedPack, setSelectedPack] = useState<string>("1 kg");

  const quoteMessage = `Hi Soham Enterprises, I would like to request a quote / sample for ${productName} (${selectedPack}). Please share details.`;
  const whatsappUrl = getWhatsAppUrl(quoteMessage);

  const handleAddToBag = () => {
    addToCart(
      {
        id: productName,
        name: productName,
        image: productImage,
        category: category || "Essential Oil",
        packSize: selectedPack,
        price: "Quote on Request",
      },
      true
    );
    toast.success(`${productName} (${selectedPack}) added to Quote Bag`);
  };

  return (
    <div className="pt-6 border-t border-stone-200/70">
      {/* Pack-Size Selector */}
      <div className="mb-4">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#1A3C2F] block mb-2">
          Select Pack Size
        </span>
        <div className="flex flex-wrap gap-2">
          {PACK_SIZES.map((size) => {
            const active = selectedPack === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedPack(size)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  active
                    ? "bg-[#1A3C2F] text-white border-[#1A3C2F] shadow-sm"
                    : "bg-white text-[#1A3C2F] border-stone-200 hover:border-[#D4AF37]"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary Add to Quote Bag + WhatsApp / Call */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <button
          type="button"
          onClick={handleAddToBag}
          className="bg-[#D4AF37] text-[#1A3C2F] py-3.5 px-5 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-[#1A3C2F] hover:text-white transition-all shadow-md flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
        >
          <ShoppingBag size={16} />
          <span>Add to Quote Bag</span>
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#1A3C2F] text-white py-3.5 px-5 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-[#25D366] hover:text-white transition-all shadow-md flex items-center justify-center gap-2 active:scale-95"
        >
          <MessageCircle size={16} />
          <span>WhatsApp Quote</span>
        </a>

        <a
          href={TEL_HREF}
          className="bg-white border-2 border-[#1A3C2F] text-[#1A3C2F] py-3.5 px-5 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-[#1A3C2F] hover:text-white transition-all flex items-center justify-center gap-2 active:scale-95"
        >
          <Phone size={15} />
          <span>Call {PHONE_DISPLAY}</span>
        </a>
      </div>
    </div>
  );
}
