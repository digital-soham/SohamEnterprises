import { Metadata } from "next";
import Link from "next/link";
import { PHONE_DISPLAY } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Soham Enterprises, Mumbai — how we collect, store, and protect contact, sample request, and B2B wholesale enquiry details.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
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
          <span className="text-[#D4AF37]">Privacy Policy</span>
        </nav>

        <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#1A3C2F] mb-6">
          Privacy Policy
        </h1>
        <p className="text-sm text-stone-500 mb-10">Last updated: December 2026</p>

        <div className="space-y-8 text-stone-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-serif font-bold text-[#1A3C2F] mb-2">
              1. Information We Collect
            </h2>
            <p>
              When you submit an enquiry through our website form, WhatsApp, phone, or email, we
              collect the contact and order details you provide—such as your name, phone number,
              email address, product names, required quantities, and industry.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold text-[#1A3C2F] mb-2">
              2. How We Use Your Information
            </h2>
            <p>
              We use your information strictly to respond to product enquiries, share quotations,
              arrange paid samples, provide product documentation (COA, GC-MS, SDS/MSDS), issue
              GST invoices, and coordinate order dispatch across Mumbai and India. We do not sell
              or rent your contact details to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold text-[#1A3C2F] mb-2">
              3. Analytics
            </h2>
            <p>
              Our website uses Google Analytics to understand aggregate page traffic and improve
              content and navigation. No personally identifiable enquiry data is shared with
              analytics tools.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-serif font-bold text-[#1A3C2F] mb-2">
              4. Contact Us
            </h2>
            <p>
              For any privacy-related questions or to request removal of your enquiry details,
              contact Soham Enterprises at{" "}
              <a
                href="mailto:sohamessentialoilsofficial@gmail.com"
                className="underline font-semibold text-[#1A3C2F]"
              >
                sohamessentialoilsofficial@gmail.com
              </a>{" "}
              or call {PHONE_DISPLAY} (20/24 Old Hanuman Lane, 2nd Floor, Kalbadevi, Mumbai
              400002).
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
