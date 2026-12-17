import { Metadata } from "next";
import Link from "next/link";
import { PHONE_DISPLAY } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of Use for Soham Enterprises, Mumbai — B2B product specifications, wholesale bulk enquiries, sample requests, payment, and pan-India delivery terms.",
  alternates: {
    canonical: "/terms-of-use",
  },
};

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-[#FDFCF8] text-[#1A3C2F] pt-36 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-stone-500 mb-8"
        >
          <Link href="/" className="hover:text-[#1A3C2F]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#D4AF37]">Terms of Use</span>
        </nav>

        <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#1A3C2F] mb-6">
          Terms of Use
        </h1>
        <p className="text-sm text-stone-500 mb-10">Last updated: December 2026</p>

        <div className="space-y-8 text-stone-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-serif font-bold text-[#1A3C2F] mb-2">
              1. Website Purpose &amp; Quotes
            </h2>
            <p>
              This website provides catalog and formulation reference information for Soham
              Enterprises, an essential oil, carrier oil, and fragrance raw material supplier in
              Kalbadevi, Mumbai. All pricing, stock availability, and pack sizes (100 ml to 25 kg
              drums) are confirmed on quotation.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold text-[#1A3C2F] mb-2">
              2. Samples, Payment &amp; Delivery
            </h2>
            <p>
              Product samples are available on a paid basis depending on oil type and quantity.
              Orders are confirmed against Advance Payment, UPI, or Bank Transfer with GST
              invoicing. Same-day delivery in Mumbai is subject to order location and feasibility;
              pan-India dispatch is arranged via courier or transport services with timelines
              depending on transport method and destination.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold text-[#1A3C2F] mb-2">
              3. Product Usage &amp; Formulation Responsibility
            </h2>
            <p>
              Usage rates and formulation guides published on our blog are general starting
              references. Buyers are responsible for verifying suitability, patch-testing, and
              complying with applicable IFRA, cosmetic, or regulatory standards for their finished
              products. COA, GC-MS reports, and SDS/MSDS are available on request.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold text-[#1A3C2F] mb-2">
              4. Contact
            </h2>
            <p>
              Soham Enterprises, 20/24 Old Hanuman Lane, 2nd Floor, Kalbadevi, Mumbai 400002.
              Email:{" "}
              <a
                href="mailto:sohamessentialoilsofficial@gmail.com"
                className="underline font-semibold text-[#1A3C2F]"
              >
                sohamessentialoilsofficial@gmail.com
              </a>{" "}
              | Phone: {PHONE_DISPLAY}.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
