import { blogPosts } from "@/lib/blogData";
import BlogPostClient from "./BlogPostClient";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  const fullTitle = `${post.seoTitle} | Soham Enterprises`;
  const description = post.metaDescription;

  return {
    title: post.seoTitle,
    description,
    keywords: [
      post.seoTitle,
      post.category,
      "Essential Oils Mumbai",
      "Essential Oil Wholesale India",
      "Soham Enterprises Blog",
    ],
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: `/blog/${slug}`,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updatedAt,
      authors: [post.author.name],
      images: [
        {
          url: post.mainImage,
          width: 1200,
          height: 630,
          alt: post.mainImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [post.mainImage],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://soham-enterprises.vercel.app";
  const imageUrl = post.mainImage.startsWith("http") ? post.mainImage : `${baseUrl}${post.mainImage}`;

  const authorSchema =
    post.author.type === "Organization"
      ? {
          "@type": "Organization",
          name: post.author.name,
          url: post.author.url || baseUrl,
        }
      : {
          "@type": "Person",
          name: post.author.name,
          jobTitle: post.author.role,
        };

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.metaDescription,
    image: imageUrl,
    datePublished: post.date,
    dateModified: post.updatedAt,
    author: authorSchema,
    publisher: {
      "@type": "Organization",
      name: "Soham Enterprises",
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/blog/${post.slug}`,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${baseUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${baseUrl}/blog/${post.slug}`,
      },
    ],
  };

  const recommendedPosts = blogPosts
    .filter((p) => p.id !== post.id)
    .sort((a, b) => {
      if (a.category === post.category && b.category !== post.category) return -1;
      if (a.category !== post.category && b.category === post.category) return 1;
      return 0;
    })
    .slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogPostClient post={post} recommendedPosts={recommendedPosts} />
    </>
  );
}
