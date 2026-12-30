import { products, getSlug } from "@/lib/products";
import { blogPosts } from "@/lib/blogData";
import { CATEGORIES } from "@/lib/categories";
import { SITE_URL } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const catalogLastModified = new Date("2026-12-29");
  const coreLastModified = new Date("2026-12-29");
  const legalLastModified = new Date("2026-12-01");

  const productUrls = products.map((product) => ({
    url: `${SITE_URL}/products/${getSlug(product.name)}`,
    lastModified: catalogLastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categoryUrls = Object.keys(CATEGORIES).map((key) => ({
    url: `${SITE_URL}/products/category/${key}`,
    lastModified: catalogLastModified,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const blogUrls = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: coreLastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/essential-oil-wholesale-supplier-india`,
      lastModified: coreLastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/essential-oil-supplier-mumbai`,
      lastModified: coreLastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/essential-oil-supplier-thane`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/essential-oil-supplier-navi-mumbai`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/essential-oil-supplier-palghar`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/lemongrass-essential-oil-supplier`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/peppermint-essential-oil-supplier`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/essential-oils-for-soap-manufacturers`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/essential-oils-for-candle-manufacturers`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/essential-oils-for-cosmetic-manufacturers`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/essential-oils-for-spa-and-salon`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified: catalogLastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...categoryUrls,
    {
      url: `${SITE_URL}/about`,
      lastModified: coreLastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: coreLastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: legalLastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms-of-use`,
      lastModified: legalLastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    ...productUrls,
    ...blogUrls,
  ];
}
