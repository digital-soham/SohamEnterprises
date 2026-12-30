import React from 'react';
import { SITE_URL, BUSINESS_INFO } from '@/lib/site';
import { PHONE_E164, WHATSAPP_DIGITS, WHATSAPP_URL } from '@/lib/contact';

export const OrganizationSchema = () => {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        "name": BUSINESS_INFO.name,
        "url": SITE_URL,
        "logo": {
          "@type": "ImageObject",
          "url": `${SITE_URL}/logo.png`,
          "width": 512,
          "height": 512
        },
        "description": "Wholesale supplier of essential oils, carrier oils, and fragrance raw materials based in Kalbadevi, Mumbai, India.",
        "foundingDate": BUSINESS_INFO.foundingDate,
        "email": BUSINESS_INFO.email,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": BUSINESS_INFO.address.streetAddress,
          "addressLocality": BUSINESS_INFO.address.locality,
          "addressRegion": BUSINESS_INFO.address.region,
          "postalCode": BUSINESS_INFO.address.postalCode,
          "addressCountry": BUSINESS_INFO.address.country
        },
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": PHONE_E164,
            "contactType": "sales",
            "areaServed": {
              "@type": "Country",
              "name": "India"
            },
            "availableLanguage": ["English", "Hindi", "Gujarati", "Marathi"]
          },
          {
            "@type": "ContactPoint",
            "telephone": `+${WHATSAPP_DIGITS}`,
            "contactType": "customer support",
            "areaServed": {
              "@type": "Country",
              "name": "India"
            },
            "availableLanguage": ["English", "Hindi"]
          }
        ],
        "sameAs": [
          BUSINESS_INFO.mapsUrl,
          WHATSAPP_URL
        ]
      },
      {
        "@type": "WholesaleStore",
        "@id": `${SITE_URL}/#store`,
        "name": `${BUSINESS_INFO.name} - Essential Oils & Extracts Wholesale`,
        "url": SITE_URL,
        "image": `${SITE_URL}/logo.png`,
        "telephone": PHONE_E164,
        "email": BUSINESS_INFO.email,
        "foundingDate": BUSINESS_INFO.foundingDate,
        "priceRange": "$$",
        "parentOrganization": { "@id": `${SITE_URL}/#organization` },
        "sameAs": [
          BUSINESS_INFO.mapsUrl,
          WHATSAPP_URL
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": BUSINESS_INFO.address.streetAddress,
          "addressLocality": BUSINESS_INFO.address.locality,
          "addressRegion": BUSINESS_INFO.address.region,
          "postalCode": BUSINESS_INFO.address.postalCode,
          "addressCountry": BUSINESS_INFO.address.country
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": BUSINESS_INFO.geo.latitude,
          "longitude": BUSINESS_INFO.geo.longitude
        },
        "areaServed": BUSINESS_INFO.serviceAreas.map((area) => ({
          "@type": area === "India" ? "Country" : area === "Maharashtra" ? "State" : "City",
          "name": area
        })),
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": BUSINESS_INFO.hours.days,
            "opens": BUSINESS_INFO.hours.opens,
            "closes": BUSINESS_INFO.hours.closes
          }
        ]
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        "url": SITE_URL,
        "name": BUSINESS_INFO.name,
        "publisher": { "@id": `${SITE_URL}/#organization` },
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
