import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { blogPosts, BlogPost } from "@/lib/blogData";

interface PurityGuidesProps {
  posts?: BlogPost[];
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  compact?: boolean;
}

export function PurityGuides({
  posts = blogPosts,
  eyebrow = "Purity & Buying Guides",
  heading = "Formulation & Sourcing Guides",
  subheading = "Technical guides on GC/MS lab verification, cold-pressed carrier oil ratios, and wholesale sourcing for cosmetic, candle, and soap manufacturers.",
  compact = false,
}: PurityGuidesProps) {
  return (
    <section
      className={compact ? "py-12" : "py-16 lg:py-20 bg-[#FDFCF8] border-t border-[#D4AF37]/20 relative overflow-hidden"}
      id="guides"
    >
      <div className={compact ? "" : "max-w-7xl mx-auto px-4 lg:px-6 relative z-10"}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#1A3C2F] text-xs font-bold uppercase tracking-widest mb-3 border border-[#D4AF37]/25">
              <BookOpen size={14} className="text-[#D4AF37]" />
              <span>{eyebrow}</span>
            </div>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-[#1A3C2F]">
              {heading}
            </h2>
            <p className="text-stone-600 text-sm md:text-base mt-2 font-light leading-relaxed">
              {subheading}
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1A3C2F] hover:text-[#D4AF37] transition-colors shrink-0"
          >
            <span>Explore All Guides / Blog</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div
          className={`grid grid-cols-1 ${
            posts.length === 1
              ? "md:grid-cols-1 max-w-2xl"
              : posts.length === 2
              ? "md:grid-cols-2"
              : "md:grid-cols-3"
          } gap-6`}
        >
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-stone-100">
                  <Image
                    src={post.mainImage}
                    alt={post.mainImageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-[#1A3C2F] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-stone-500 font-bold mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} className="text-[#D4AF37]" />
                      {post.updatedAt}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} className="text-[#D4AF37]" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg md:text-xl font-serif font-bold text-[#1A3C2F] mb-2 leading-snug group-hover:text-[#D4AF37] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-xs md:text-sm text-stone-600 font-light leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-stone-100 bg-[#fdfcf8] flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#1A3C2F] group-hover:text-[#D4AF37]">
                <span>Read Buying Guide</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
