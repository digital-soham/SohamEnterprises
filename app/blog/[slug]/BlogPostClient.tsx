"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowLeft, ArrowRight, Sparkles, Share2, FileDown, MessageCircle, Phone } from "lucide-react";
import { BlogPost } from "@/lib/blogData";
import { getWhatsAppUrl, PHONE_DISPLAY, TEL_HREF, WHATSAPP_DISPLAY } from "@/lib/contact";
import { MandalaIcon } from "@/components/ui/MandalaIcon";
import { toast } from "sonner";

interface BlogPostClientProps {
  post: BlogPost;
  recommendedPosts: BlogPost[];
}

function renderRichText(text: string): React.ReactNode[] {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (href.startsWith("http") || href.endsWith(".pdf")) {
        return (
          <a
            key={idx}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-semibold underline decoration-secondary/70 underline-offset-4 hover:text-secondary transition-colors"
          >
            {label}
          </a>
        );
      }
      return (
        <Link
          key={idx}
          href={href}
          className="text-primary font-semibold underline decoration-secondary/70 underline-offset-4 hover:text-secondary transition-colors"
        >
          {label}
        </Link>
      );
    }

    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold text-primary">
          {renderRichText(part.slice(2, -2))}
        </strong>
      );
    }

    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function BlogPostClient({ post, recommendedPosts }: BlogPostClientProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Article link copied to clipboard!");
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground relative pb-24 overflow-hidden">
      {/* Golden Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-secondary origin-left z-[999] shadow-sm"
        style={{ scaleX }}
      />

      {/* Decorative patterns */}
      <div className="absolute inset-0 bg-ganesh-pattern opacity-[0.03] pointer-events-none mix-blend-multiply z-0" />
      <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Header Container */}
      <section className="relative pt-36 md:pt-44 px-6 z-10">
        <div className="max-w-4xl mx-auto">
          {/* Visible Breadcrumb & Back / Share */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-gray-100">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-primary transition-colors flex items-center gap-1.5">
                <ArrowLeft size={13} />
                Guides / Blog
              </Link>
            </nav>

            <button
              onClick={handleShare}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-all active:scale-95 cursor-pointer"
              title="Copy link to clipboard"
            >
              <Share2 size={13} className="text-secondary" />
              Share Article
            </button>
          </div>

          {/* Post Header Data */}
          <div className="text-center md:text-left">
            <span className="inline-block bg-accent text-primary font-bold text-[10px] uppercase tracking-widest px-4 py-2 border border-secondary/20 mb-6">
              {post.category}
            </span>

            <h1 className="text-3xl md:text-5xl lg:text-5xl font-serif font-bold text-primary mb-6 leading-tight">
              {post.title}
            </h1>

            <p className="text-base md:text-lg text-muted-foreground font-light mb-8 leading-relaxed max-w-3xl">
              {post.excerpt}
            </p>

            {/* Author Profile and Metadata */}
            <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 pt-6 border-t border-gray-100">
              <div className="flex items-center gap-4">
                <Image
                  src={post.author.avatar}
                  alt={post.author.name}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full object-contain bg-white p-1 border-2 border-secondary shadow-md"
                />
                <div className="text-left">
                  <p className="text-sm font-bold text-primary">{post.author.name}</p>
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-medium mt-0.5">
                    {post.author.role}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                <span className="flex items-center gap-1.5">
                  <Calendar size={13} className="text-secondary" />
                  Updated: {post.updatedAt}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={13} className="text-secondary" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </div>

          {/* Main Hero Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative w-full h-[260px] md:h-[480px] my-12 overflow-hidden shadow-2xl border-[6px] border-double border-secondary/40 p-1 bg-white"
          >
            <div className="relative w-full h-full overflow-hidden border border-secondary/20">
              <Image
                src={post.mainImage}
                alt={post.mainImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-ganesh-pattern-royal opacity-5 pointer-events-none mix-blend-overlay" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Body Content */}
      <section className="relative px-6 z-10">
        <div className="max-w-3xl mx-auto">
          {post.content.map((block, idx) => {
            switch (block.type) {
              case "paragraph": {
                const text = block.value || "";
                if (idx === 0) {
                  const firstChar = text.charAt(0);
                  const restText = text.slice(1);
                  return (
                    <p
                      key={idx}
                      className="text-base md:text-lg text-foreground/85 leading-relaxed font-light mb-6"
                    >
                      <span className="float-left text-5xl md:text-6xl font-serif font-bold text-secondary mr-3 mt-1 leading-[0.8] border-r-2 border-primary/10 pr-2">
                        {firstChar}
                      </span>
                      {renderRichText(restText)}
                    </p>
                  );
                }
                return (
                  <p
                    key={idx}
                    className="text-base md:text-lg text-foreground/85 leading-relaxed font-light mb-6"
                  >
                    {renderRichText(text)}
                  </p>
                );
              }

              case "heading":
                return (
                  <h2
                    key={idx}
                    className="text-2xl md:text-3xl font-serif font-bold text-primary mt-12 mb-5 border-l-4 border-secondary pl-4 leading-tight"
                  >
                    {block.value}
                  </h2>
                );

              case "quote":
                return (
                  <blockquote
                    key={idx}
                    className="my-10 p-8 bg-accent/40 border-l-4 border-secondary relative overflow-hidden shadow-sm rounded-r-lg"
                  >
                    <p
                      className={`text-lg md:text-xl font-serif text-primary leading-relaxed relative z-10 ${
                        block.author ? "italic mb-4" : ""
                      }`}
                    >
                      {block.author ? (
                        <>
                          &ldquo;{renderRichText(block.value || "")}&rdquo;
                        </>
                      ) : (
                        renderRichText(block.value || "")
                      )}
                    </p>
                    {block.author && (
                      <footer className="text-xs uppercase tracking-widest font-bold text-secondary text-right relative z-10">
                        — {block.author}
                      </footer>
                    )}
                  </blockquote>
                );

              case "list":
                return (
                  <div key={idx} className="my-8 bg-white/80 border border-secondary/20 p-6 md:p-8 shadow-sm">
                    {block.value && (
                      <p className="font-bold text-primary mb-5 text-xs uppercase tracking-[0.2em] flex items-center gap-2">
                        <Sparkles size={13} className="text-secondary" />
                        {block.value}
                      </p>
                    )}
                    {block.ordered ? (
                      <ol className="space-y-4">
                        {block.items?.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3.5 text-sm md:text-base leading-relaxed text-foreground/80 font-light"
                          >
                            <span className="font-bold text-secondary min-w-[1.25rem] flex-shrink-0">
                              {i + 1}.
                            </span>
                            <span>{renderRichText(item)}</span>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <ul className="space-y-4">
                        {block.items?.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3.5 text-sm md:text-base leading-relaxed text-foreground/80 font-light"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2.5 flex-shrink-0 shadow-sm" />
                            <span>{renderRichText(item)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );

              case "table":
                if (!block.table) return null;
                return (
                  <div key={idx} className="my-10 bg-white border border-secondary/25 shadow-sm overflow-hidden">
                    {block.caption && (
                      <div className="px-5 py-3 bg-[#fdfcf8] border-b border-secondary/20 text-xs font-bold uppercase tracking-wider text-primary">
                        {block.caption}
                      </div>
                    )}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs md:text-sm">
                        <thead>
                          <tr className="bg-[#1A3C2F] text-white">
                            {block.table.headers.map((header, hIdx) => (
                              <th key={hIdx} className="py-3.5 px-4 font-bold tracking-wide whitespace-nowrap">
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {block.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className={rIdx % 2 === 1 ? "bg-[#fdfcf8]" : "bg-white"}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="py-3.5 px-4 text-foreground/85 leading-relaxed align-top">
                                  {renderRichText(cell)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );

              case "image":
                if (!block.value) return null;
                return (
                  <figure key={idx} className="my-10 bg-white border border-secondary/25 p-2 shadow-sm">
                    <div className="relative w-full aspect-[16/9] overflow-hidden bg-stone-100">
                      <Image
                        src={block.value}
                        alt={block.caption || post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="object-cover"
                      />
                    </div>
                    {block.caption && (
                      <figcaption className="px-3 pt-3 pb-1 text-xs text-muted-foreground italic text-center">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );

              case "download":
                return (
                  <div
                    key={idx}
                    className="my-8 bg-[#fdfcf8] border-2 border-secondary/30 p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
                  >
                    <div>
                      <p className="text-base font-serif font-bold text-primary mb-1">
                        {block.value}
                      </p>
                      {block.caption && (
                        <p className="text-xs md:text-sm text-muted-foreground font-light">
                          {block.caption}
                        </p>
                      )}
                    </div>
                    {block.href && (
                      <a
                        href={block.href}
                        download
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-primary text-white px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-secondary hover:text-primary transition-colors shrink-0 shadow-sm"
                      >
                        <FileDown size={16} />
                        <span>{block.buttonLabel || "Download PDF"}</span>
                      </a>
                    )}
                  </div>
                );

              case "cta":
                return (
                  <div
                    key={idx}
                    className="my-12 bg-[#1A3C2F] text-white border-[4px] border-double border-secondary/50 p-8 md:p-10 shadow-xl"
                  >
                    <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3 text-white">
                      {block.value}
                    </h3>
                    {block.caption && (
                      <p className="text-white/75 text-sm md:text-base font-light mb-6 max-w-2xl leading-relaxed">
                        {block.caption}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-3">
                      <Link
                        href={block.href || "/#contact"}
                        className="inline-flex items-center gap-2 bg-secondary text-primary px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors shadow"
                      >
                        <span>{block.buttonLabel || "Request Sample COA / Bulk Quote"}</span>
                        <ArrowRight size={14} />
                      </Link>
                      {block.secondaryHref && (
                        <Link
                          href={block.secondaryHref}
                          className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-colors"
                        >
                          <span>{block.secondaryLabel || "Browse Products"}</span>
                        </Link>
                      )}
                      <a
                        href={getWhatsAppUrl("Hi Soham Enterprises, I would like a sample COA and bulk wholesale quote.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-[#1fb857] transition-colors"
                      >
                        <MessageCircle size={15} />
                        <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                      </a>
                      <a
                        href={TEL_HREF}
                        className="inline-flex items-center gap-2 bg-white/10 border border-white/25 text-white px-5 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-colors"
                      >
                        <Phone size={15} />
                        <span>Call: {PHONE_DISPLAY}</span>
                      </a>
                    </div>
                  </div>
                );

              default:
                return null;
            }
          })}

          {/* Central Heritage Motif Divider */}
          <div className="flex items-center justify-center gap-4 my-14 py-4">
            <div className="h-[1px] w-24 bg-gradient-to-r from-transparent to-secondary/40" />
            <MandalaIcon className="w-6 h-6 text-secondary/60 animate-[spin_120s_linear_infinite]" />
            <div className="h-[1px] w-24 bg-gradient-to-l from-transparent to-secondary/40" />
          </div>
        </div>
      </section>

      {/* Recommended Reads */}
      {recommendedPosts.length > 0 && (
        <section className="border-t border-gray-100 pt-16 px-6 max-w-5xl mx-auto relative z-10">
          <h3 className="text-2xl font-serif text-primary font-bold tracking-wider mb-10 text-center">
            More Formulation &amp; Sourcing Guides
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {recommendedPosts.map((rPost, idx) => (
              <motion.div
                key={rPost.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
              >
                <Link href={`/blog/${rPost.slug}`} className="group block h-full">
                  <div className="bg-white border border-gray-100 rounded-none overflow-hidden hover:shadow-lg hover:border-secondary/20 transition-all duration-500 h-full flex flex-col justify-between shadow-sm">
                    <div>
                      <div className="relative h-48 w-full overflow-hidden bg-stone-100">
                        <Image
                          src={rPost.mainImage}
                          alt={rPost.mainImageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
                        <span className="absolute top-3 left-3 bg-primary text-white font-bold text-[8px] uppercase tracking-widest px-2.5 py-1 shadow-sm">
                          {rPost.category}
                        </span>
                      </div>

                      <div className="p-5">
                        <div className="flex items-center gap-3 text-[9px] uppercase tracking-widest text-muted-foreground font-bold mb-3">
                          <span className="flex items-center gap-1">
                            <Calendar size={10} className="text-secondary" />
                            {rPost.updatedAt}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={10} className="text-secondary" />
                            {rPost.readTime}
                          </span>
                        </div>
                        <h4 className="text-lg font-serif font-bold text-primary leading-snug mb-2 group-hover:text-secondary transition-colors duration-300">
                          {rPost.title}
                        </h4>
                      </div>
                    </div>

                    <div className="p-5 pt-3 border-t border-gray-50 flex items-center justify-between bg-[#fdfcf8] text-[9px] font-bold uppercase tracking-widest text-primary group-hover:text-secondary group-hover:translate-x-1.5 transition-all duration-300">
                      Read Guide
                      <ArrowRight size={10} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
