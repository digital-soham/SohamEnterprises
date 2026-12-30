import React from 'react';
import { Product, getSlug } from '@/lib/products';
import { SITE_URL } from '@/lib/site';

interface ProductSchemaProps {
  products: Product[];
}

export const ProductSchema: React.FC<ProductSchemaProps> = ({ products }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/products#collection`,
    "name": "Essential Oils, Carrier Oils & Natural Raw Materials Catalogue | Soham Enterprises",
    "description": "Wholesale catalogue of essential oils, cold-pressed carrier oils, aroma chemicals, and natural extracts from Soham Enterprises, Kalbadevi, Mumbai.",
    "url": `${SITE_URL}/products`,
    "mainEntity": {
      "@type": "ItemList",
      "numberOfItems": products.length,
      "itemListElement": products.map((product, index) => {
        const slug = getSlug(product.name);
        return {
          "@type": "ListItem",
          "position": index + 1,
          "name": product.name,
          "url": `${SITE_URL}/products/${slug}`,
          "item": {
            "@type": "Product",
            "name": product.name,
            "url": `${SITE_URL}/products/${slug}`,
            "description": product.description || `${product.name} wholesale supply from Soham Enterprises, Kalbadevi, Mumbai.`,
            "image": product.image ? `${SITE_URL}${product.image}` : `${SITE_URL}/logo.png`,
            "brand": {
              "@type": "Brand",
              "name": "Soham Enterprises"
            }
          }
        };
      })
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
