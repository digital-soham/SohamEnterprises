import React from 'react';

export const OrganizationSchema = () => {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sohamenterprises.vercel.app";

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        "name": "Soham Enterprises",
        "url": baseUrl,
        "logo": {
          "@type": "ImageObject",
          "url": `${baseUrl}/logo.png`,
          "width": 512,
          "height": 512
        },
        "description": "Wholesale supplier of essential oils, carrier oils, and fragrance raw materials based in Kalbadevi, Mumbai, India.",
        "foundingDate": "2014-06-03",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi",
          "addressLocality": "Mumbai",
          "addressRegion": "Maharashtra",
          "postalCode": "400002",
          "addressCountry": "IN"
        },
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": "+919930996570",
            "contactType": "sales",
            "areaServed": ["IN", "Worldwide"],
            "availableLanguage": ["English", "Hindi", "Gujarati", "Marathi"]
          },
          {
            "@type": "ContactPoint",
            "telephone": "+919930282855",
            "contactType": "customer support",
            "areaServed": ["IN", "Worldwide"],
            "availableLanguage": ["English", "Hindi"]
          }
        ],
        "sameAs": [
          "https://maps.google.com/maps?cid=4273157469694114729",
          "https://wa.me/919930282855",
          "https://www.linkedin.com/company/soham-enterprise",
          "https://twitter.com/sohamentofficial"
        ]
      },
      {
        "@type": "WholesaleStore",
        "@id": `${baseUrl}/#store`,
        "name": "Soham Enterprises - Essential Oils & Extracts Wholesale",
        "url": baseUrl,
        "image": `${baseUrl}/logo.png`,
        "telephone": "+919930996570",
        "priceRange": "$$",
        "parentOrganization": { "@id": `${baseUrl}/#organization` },
        "sameAs": [
          "https://maps.google.com/maps?cid=4273157469694114729",
          "https://wa.me/919930282855"
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi",
          "addressLocality": "Mumbai",
          "addressRegion": "Maharashtra",
          "postalCode": "400002",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 18.948604,
          "longitude": 72.828613
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "11:30",
            "closes": "18:00"
          }
        ]
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        "url": baseUrl,
        "name": "Soham Enterprises",
        "publisher": { "@id": `${baseUrl}/#organization` },
        "inLanguage": "en-IN"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
