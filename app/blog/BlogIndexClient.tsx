"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Search, Calendar, Clock, ArrowRight, BookOpen, Sparkles, ShieldCheck } from "lucide-react";
import { blogPosts } from "@/lib/blogData";
import { MandalaIcon } from "@/components/ui/MandalaIcon";
import { toast } from "sonner";

const categories = [
  "All",
  "Quality & Lab Testing",
  "Carrier Oils",
  "Candle & Soap",
  "Sourcing & Pricing",
];

export default function BlogIndexClient() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    toast.success("Subscribed to Soham Enterprises Purity & Wisdom Journal!");
    setNewsletterEmail("");
  };

  return (
    <main className="min-h-screen bg-background text-foreground relative overflow-hidden pb-24">
      {/* Background Indian Patterns */}
      <div className="absolute inset-0 bg-ganesh-pattern opacity-[0.05] pointer-events-none mix-blend-multiply z-0" />
      <div className="absolute top-[20%] left-[-15%] w-[600px] h-[600px] bg-accent/30 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Header Section */}
      <section className="relative pt-36 md:pt-44 pb-12 px-6 z-10 text-center">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-secondary" />
            <MandalaIcon className="w-8 h-8 text-secondary animate-[spin_80s_linear_infinite]" />
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-secondary" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-secondary text-xs md:text-sm tracking-[0.3em] uppercase mb-4 font-bold"
          >
            Soham Chronicles &amp; B2B Sourcing Guides
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-4xl md:text-6xl font-serif font-bold text-primary mb-6 leading-tight"
          >
            Purity &amp; Wisdom{" "}
            <span className="italic font-light text-primary/80">Journal</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed mb-8"
          >
            Technical guides on GC/MS purity verification, cold-pressed Ayurvedic carrier oil selection, and flash-point safe wholesale essential oil sourcing from Kalbadevi, Mumbai.
          </motion.p>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="relative max-w-md mx-auto"
          >
            <label htmlFor="blog-search-input" className="sr-only">
              Search essential oil sourcing guides
            </label>
            <input
              id="blog-search-input"
              type="text"
              aria-label="Search essential oil sourcing guides"
              placeholder="Search articles (GC/MS, Jojoba, Soy Wax, COA)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-secondary/20 rounded-full py-4 pl-12 pr-6 text-sm text-foreground focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all shadow-sm"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
          </motion.div>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section className="px-6 mb-12 relative z-10">
        <div className="max-w-5xl mx-auto border-b border-gray-200/60 pb-2">
          <div className="flex overflow-x-auto gap-2 md:gap-4 justify-start md:justify-center scrollbar-hide py-2 px-1">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-5 py-2 text-xs font-bold uppercase tracking-widest transition-all rounded-full whitespace-nowrap active:scale-95 cursor-pointer ${
                    isActive
                      ? "text-white bg-primary"
                      : "text-foreground/60 hover:text-primary hover:bg-accent/40"
                  }`}
                >
                  <span className="relative z-10">{category}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryTab"
                      className="absolute inset-0 bg-primary rounded-full z-0 border border-secondary/20"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Equal Visibility Articles Grid */}
      <section className="px-6 relative z-10 max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          {filteredPosts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-20 bg-white border border-secondary/10 rounded-2xl shadow-sm p-8"
            >
              <BookOpen className="w-12 h-12 text-secondary/40 mx-auto mb-4" />
              <h2 className="text-xl font-serif text-primary font-bold mb-2">No Articles Found</h2>
              <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                We couldn&apos;t find any guides matching &ldquo;{searchQuery}&rdquo; in {selectedCategory}. Try resetting the category filter.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={selectedCategory + searchQuery}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredPosts.map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.5 }}
                >
                  <Link href={`/blog/${post.slug}`} className="group block h-full">
                    <article className="bg-white border border-gray-200/80 rounded-none overflow-hidden hover:shadow-xl hover:border-secondary/40 transition-all duration-500 flex flex-col justify-between h-full shadow-sm relative">
                      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-secondary/0 group-hover:border-secondary/60 group-hover:w-4 group-hover:h-4 transition-all duration-300 z-10" />
                      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-secondary/0 group-hover:border-secondary/60 group-hover:w-4 group-hover:h-4 transition-all duration-300 z-10" />

                      <div>
                        <div className="relative h-56 w-full overflow-hidden bg-stone-100">
                          <Image
                            src={post.mainImage}
                            alt={post.mainImageAlt}
                            fill
                            priority={idx === 0}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                          <span className="absolute top-4 left-4 bg-primary text-white font-bold text-[9px] uppercase tracking-widest px-3 py-1.5 border border-secondary/20 shadow-sm">
                            {post.category}
                          </span>
                        </div>

                        <div className="p-6">
                          <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-4">
                            <span className="flex items-center gap-1">
                              <Calendar size={12} className="text-secondary" />
                              {post.updatedAt}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock size={12} className="text-secondary" />
                              {post.readTime}
                            </span>
                          </div>

                          <h2 className="text-xl md:text-2xl font-serif font-bold text-primary mb-3 leading-snug group-hover:text-secondary transition-colors duration-300">
                            {post.title}
                          </h2>
                          <p className="text-xs md:text-sm text-muted-foreground leading-relaxed font-light line-clamp-3">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="p-6 pt-4 border-t border-gray-100 flex items-center justify-between bg-[#fdfcf8]">
                        <div className="flex items-center gap-2.5">
                          <Image
                            src={post.author.avatar}
                            alt={post.author.name}
                            width={32}
                            height={32}
                            className="w-8 h-8 rounded-full object-contain bg-white p-0.5 border border-secondary/25 shadow-sm"
                          />
                          <span className="text-[11px] font-bold text-primary line-clamp-1">
                            {post.author.name}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-primary group-hover:text-secondary group-hover:translate-x-1 transition-all duration-300 shrink-0 ml-2">
                          Read Guide
                          <ArrowRight size={12} />
                        </div>
                      </div>
                    </article>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Brief B2B Sourcing Overview (250+ words for /blog Hub Context & Internal Linking) */}
      <section className="px-6 mt-20 relative z-10 max-w-6xl mx-auto">
        <div className="bg-white border border-secondary/20 p-8 md:p-12 shadow-sm">
          <div className="flex items-center gap-2 text-secondary text-xs font-bold uppercase tracking-widest mb-3">
            <ShieldCheck size={16} />
            <span>B2B Formulation &amp; Procurement Knowledge Base</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-5">
            About the Soham Enterprises Purity &amp; Wholesale Sourcing Journal
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm md:text-base text-muted-foreground font-light leading-relaxed">
            <p>
              Operating from Old Hanuman Lane in Kalbadevi, Mumbai since 2014, Soham Enterprises supplies cosmetic laboratories, Ayurvedic tailam brands, cold-process soap artisans, and soy-wax candle makers across India. Our technical journal documents real-world procurement standards so formulators and QA managers can evaluate raw materials before committing to 5 kg, 25 kg, or 180 kg commercial drums. Every guide pairs laboratory quality benchmarks—such as Gas Chromatography-Mass Spectrometry (GC/MS) peak validation, refractive index, specific gravity, optical rotation, and closed-cup flash points—with practical formulation ratios.
            </p>
            <p>
              Whether you are checking a batch Certificate of Analysis (COA) on flagship botanicals in our{" "}
              <Link href="/products/category/essential-oils" className="text-primary font-semibold underline decoration-secondary/60 hover:text-secondary">
                Pure Essential Oils
              </Link>{" "}
              hub, comparing fatty acid profiles across our{" "}
              <Link href="/products/category/carrier-oils" className="text-primary font-semibold underline decoration-secondary/60 hover:text-secondary">
                Cold-Pressed Carrier Oils
              </Link>{" "}
              range, or arranging same-day dispatch through our{" "}
              <Link href="/essential-oil-supplier-mumbai" className="text-primary font-semibold underline decoration-secondary/60 hover:text-secondary">
                Mumbai wholesale supply
              </Link>
              , explore the{" "}
              <Link href="/products" className="text-primary font-semibold underline decoration-secondary/60 hover:text-secondary">
                full product catalog
              </Link>{" "}
              or{" "}
              <Link href="/#contact" className="text-primary font-semibold underline decoration-secondary/60 hover:text-secondary">
                request sample COAs and bulk pricing
              </Link>{" "}
              directly from our desk.
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter Component */}
      <section className="px-6 mt-16 relative z-10">
        <div className="max-w-4xl mx-auto bg-[#0F231B] text-white border-[4px] border-double border-secondary/40 rounded-none p-8 md:p-16 shadow-2xl relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-ganesh-pattern-royal opacity-[0.03] pointer-events-none mix-blend-plus-lighter" />

          <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-secondary/50" />
          <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-secondary/50" />
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-secondary/50" />
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-secondary/50" />

          <div className="relative z-10 max-w-xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4 text-secondary">
              <Sparkles size={16} className="animate-pulse" />
              <span className="text-xs uppercase font-serif tracking-[0.2em] font-bold">The Scent of Knowledge</span>
              <Sparkles size={16} className="animate-pulse" />
            </div>

            <h3 className="text-3xl md:text-4xl font-serif mb-4">Subscribe to Our Wisdom Journal</h3>
            <p className="text-white/60 text-xs md:text-sm font-light leading-relaxed mb-8">
              Join our B2B formulator circle. Receive quarterly updates on GC/MS crop harvests, IFRA compliance notes, and wholesale formulation guides.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 justify-center items-stretch">
              <label htmlFor="journal-newsletter-email" className="sr-only">
                Email address for Wisdom Journal newsletter
              </label>
              <input
                id="journal-newsletter-email"
                type="email"
                aria-label="Email address for Wisdom Journal newsletter"
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                className="bg-white/5 border border-secondary/30 rounded-none px-6 py-3 text-sm text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary flex-1 transition-all"
              />
              <button
                type="submit"
                className="bg-secondary text-primary hover:bg-white hover:text-primary transition-all duration-300 font-bold uppercase tracking-widest text-xs px-8 py-3 whitespace-nowrap shadow-md active:translate-y-0.5 cursor-pointer"
              >
                Join Circle
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
