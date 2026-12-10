import Link from "next/link";
import { ArrowRight, CheckCircle2, FileText, MapPin, MessageCircle, Phone } from "lucide-react";

export interface B2BLandingSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface B2BProductHighlight {
  name: string;
  slug: string;
  note: string;
}

export interface B2BFaqItem {
  question: string;
  answer: string;
}

export interface B2BRelatedLink {
  label: string;
  href: string;
}

export interface B2BLandingPageProps {
  eyebrow: string;
  h1: string;
  intro: string;
  canonicalPath: string;
  breadcrumbLabel: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  keySpecs: { label: string; value: string }[];
  sections: B2BLandingSection[];
  productHighlights?: {
    heading: string;
    intro: string;
    items: B2BProductHighlight[];
  };
  orderingSteps: string[];
  faqs: B2BFaqItem[];
  relatedLinks: B2BRelatedLink[];
  whatsappPrefill: string;
}

export function B2BLandingPage({
  eyebrow,
  h1,
  intro,
  canonicalPath,
  breadcrumbLabel,
  overviewHeading,
  overviewParagraphs,
  keySpecs,
  sections,
  productHighlights,
  orderingSteps,
  faqs,
  relatedLinks,
  whatsappPrefill,
}: B2BLandingPageProps) {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://soham-enterprises.vercel.app";
  const whatsappUrl = `https://wa.me/919930282855?text=${encodeURIComponent(whatsappPrefill)}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
      { "@type": "ListItem", position: 2, name: breadcrumbLabel, item: `${baseUrl}${canonicalPath}` },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-[#fdfcf8] text-[#1A3C2F] pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pb-14 border-b border-[#1A3C2F]/10">
        <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-widest text-[#1A3C2F]/60 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-[#d4af37] transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#1A3C2F] font-semibold">{breadcrumbLabel}</span>
        </nav>

        <div className="flex items-center gap-3 mb-4">
          <span className="h-[1px] w-8 bg-[#d4af37]" />
          <span className="text-[#d4af37] font-bold uppercase tracking-[0.2em] text-xs">
            {eyebrow}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-serif font-bold text-[#1A3C2F] leading-tight mb-6 max-w-4xl">
          {h1}
        </h1>

        <p className="text-base md:text-lg text-[#1A3C2F]/80 max-w-3xl leading-relaxed mb-8">
          {intro}
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white px-6 py-3.5 text-sm font-bold uppercase tracking-wider hover:opacity-90 transition-opacity inline-flex items-center gap-2"
          >
            <MessageCircle size={18} />
            Request Bulk Quote on WhatsApp
          </a>
          <a
            href="tel:+919930996570"
            className="bg-[#1A3C2F] text-white px-6 py-3.5 text-sm font-bold uppercase tracking-wider hover:bg-[#1A3C2F]/90 transition-colors inline-flex items-center gap-2"
          >
            <Phone size={18} />
            Call +91 99309 96570
          </a>
          <Link
            href="/products"
            className="border border-[#1A3C2F]/30 text-[#1A3C2F] px-6 py-3.5 text-sm font-bold uppercase tracking-wider hover:border-[#1A3C2F] transition-colors inline-flex items-center gap-2"
          >
            Browse Full Catalogue
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Overview & Key Supply Facts */}
      <section className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-3 gap-10 border-b border-[#1A3C2F]/10">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-2xl md:text-3xl font-serif font-semibold text-[#1A3C2F]">
            {overviewHeading}
          </h2>
          {overviewParagraphs.map((paragraph, index) => (
            <p key={index} className="text-[#1A3C2F]/80 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="bg-white border border-[#1A3C2F]/10 p-6 h-fit">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[#d4af37] mb-4">
            Supply Summary
          </h3>
          <dl className="space-y-3 text-sm">
            {keySpecs.map((spec, index) => (
              <div key={index} className="border-b border-[#1A3C2F]/10 pb-2 last:border-b-0 last:pb-0">
                <dt className="text-[#1A3C2F]/60 text-xs uppercase tracking-wider">{spec.label}</dt>
                <dd className="font-medium text-[#1A3C2F] mt-0.5">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      {/* Detailed Sections */}
      <section className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-[#1A3C2F]/10">
        {sections.map((section, index) => (
          <div key={index} className="bg-white border border-[#1A3C2F]/10 p-7">
            <h2 className="text-xl md:text-2xl font-serif font-semibold text-[#1A3C2F] mb-4">
              {section.heading}
            </h2>
            <div className="space-y-3 text-sm md:text-base text-[#1A3C2F]/80 leading-relaxed">
              {section.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-4 space-y-2.5">
                {section.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#1A3C2F]/85">
                    <CheckCircle2 size={16} className="text-[#d4af37] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      {/* Suitable Products (used on industry pages or related oils) */}
      {productHighlights && (
        <section className="max-w-6xl mx-auto px-6 py-14 border-b border-[#1A3C2F]/10">
          <h2 className="text-2xl md:text-3xl font-serif font-semibold text-[#1A3C2F] mb-3">
            {productHighlights.heading}
          </h2>
          <p className="text-[#1A3C2F]/80 max-w-3xl mb-8 leading-relaxed">
            {productHighlights.intro}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {productHighlights.items.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="bg-white border border-[#1A3C2F]/10 p-5 hover:border-[#d4af37] transition-colors group"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-serif text-lg font-semibold text-[#1A3C2F] group-hover:text-[#d4af37] transition-colors">
                    {item.name}
                  </h3>
                  <ArrowRight size={16} className="text-[#1A3C2F]/50 group-hover:translate-x-1 transition-transform" />
                </div>
                <p className="text-sm text-[#1A3C2F]/75 leading-relaxed">{item.note}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Bulk Enquiry & Ordering Process */}
      <section className="max-w-6xl mx-auto px-6 py-14 border-b border-[#1A3C2F]/10">
        <div className="bg-[#1A3C2F] text-white p-8 md:p-10">
          <div className="flex items-center gap-2 text-[#d4af37] text-xs font-bold uppercase tracking-widest mb-3">
            <FileText size={16} />
            <span>How to Enquire &amp; Order</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-semibold mb-6">
            Bulk &amp; Sample Supply Process
          </h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {orderingSteps.map((step, index) => (
              <li key={index} className="border-t border-white/20 pt-4">
                <span className="text-[#d4af37] font-bold text-xs uppercase tracking-widest block mb-2">
                  Step 0{index + 1}
                </span>
                <p className="text-sm text-white/85 leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-white/80">
            <div className="flex items-start gap-2">
              <MapPin size={18} className="text-[#d4af37] shrink-0 mt-0.5" />
              <span>
                Soham Enterprises • 20/24 Old Hanuman Lane, 2nd Floor, Kalbadevi, Mumbai 400002
              </span>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#d4af37] text-[#1A3C2F] px-6 py-3 font-bold uppercase tracking-wider text-xs hover:bg-white transition-colors"
            >
              Get Quotation Now
            </a>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-6xl mx-auto px-6 py-14 border-b border-[#1A3C2F]/10">
        <h2 className="text-2xl md:text-3xl font-serif font-semibold text-[#1A3C2F] mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white border border-[#1A3C2F]/10 p-6">
              <h3 className="font-serif text-lg font-semibold text-[#1A3C2F] mb-2">
                {faq.question}
              </h3>
              <p className="text-sm md:text-base text-[#1A3C2F]/80 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Internal Links */}
      <section className="max-w-6xl mx-auto px-6 pt-12">
        <h2 className="text-sm font-bold uppercase tracking-widest text-[#1A3C2F]/60 mb-4">
          Related Pages
        </h2>
        <div className="flex flex-wrap gap-3">
          {relatedLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="bg-white border border-[#1A3C2F]/15 px-4 py-2 text-sm text-[#1A3C2F] hover:border-[#d4af37] hover:text-[#d4af37] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
