"use client";

import { Phone, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { getWhatsAppUrl, TEL_HREF } from "@/lib/contact";

export function MobileStickyBar() {
  const { cartCount, setIsCartOpen } = useCart();

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0F231B]/95 backdrop-blur-md border-t border-[#d4af37]/40 px-3 py-2 shadow-[0_-4px_20px_rgba(0,0,0,0.2)]">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={TEL_HREF}
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-white/10 text-white text-xs font-bold uppercase tracking-wider active:scale-95 transition-transform"
        >
          <Phone size={14} className="text-[#d4af37]" />
          <span>Call</span>
        </a>

        <a
          href={getWhatsAppUrl("Hi Soham Enterprises, I would like to request a wholesale quote.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#25D366] text-white text-xs font-bold uppercase tracking-wider active:scale-95 transition-transform"
        >
          <MessageCircle size={14} />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#d4af37] text-[#0F231B] text-xs font-bold uppercase tracking-wider active:scale-95 transition-transform cursor-pointer"
        >
          <ShoppingBag size={14} />
          <span>Quote Bag</span>
          {cartCount > 0 && (
            <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-[#0F231B] text-white text-[10px] leading-none font-bold">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
