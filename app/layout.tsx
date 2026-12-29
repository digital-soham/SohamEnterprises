import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { OrganizationSchema } from "@/components/seo/OrganizationSchema";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

import { Toaster } from "sonner";

// ... existing code ...

import {
  SITE_URL,
  IS_PREVIEW_DEPLOYMENT,
  GA_MEASUREMENT_ID,
  GSC_VERIFICATION_TOKEN,
} from "@/lib/site";

const lato = Lato({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Wholesale Essential Oils & Fragrance Raw Materials | Soham Enterprises",
    template: "%s | Soham Enterprises",
  },
  applicationName: "Soham Enterprises",
  description:
    "Source essential oils, carrier oils and fragrance raw materials in bulk from Soham Enterprises, Kalbadevi, Mumbai. Request samples and wholesale quotations across India.",
  authors: [{ name: "Soham Enterprises" }],
  creator: "Soham Enterprises",
  publisher: "Soham Enterprises",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    title: "Wholesale Essential Oils & Fragrance Raw Materials | Soham Enterprises",
    description:
      "Source essential oils, carrier oils and fragrance raw materials in bulk from Soham Enterprises, Kalbadevi, Mumbai. Request samples and wholesale quotations across India.",
    url: SITE_URL,
    siteName: "Soham Enterprises",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Soham Enterprises - Wholesale Essential Oils & Fragrance Raw Materials",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wholesale Essential Oils & Fragrance Raw Materials | Soham Enterprises",
    description:
      "Bulk suppliers of essential oils, carrier oils, and fragrance raw materials from Kalbadevi, Mumbai.",
    images: ["/logo.png"],
  },
  verification: GSC_VERIFICATION_TOKEN
    ? {
        google: GSC_VERIFICATION_TOKEN,
      }
    : undefined,
  robots: IS_PREVIEW_DEPLOYMENT
    ? {
        index: false,
        follow: false,
      }
    : {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-video-preview": -1,
          "max-image-preview": "large",
          "max-snippet": -1,
        },
      },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-scroll-behavior="smooth">
      <body
        className={`${playfair.variable} ${lato.variable} antialiased bg-background text-foreground`}
      >
        {GA_MEASUREMENT_ID && !IS_PREVIEW_DEPLOYMENT && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
        <OrganizationSchema />
        <CartProvider>
          <Navbar />
          {children}
          <Footer />
          <MobileStickyBar />
          <CartDrawer />
          <Toaster richColors position="top-center" />
        </CartProvider>
        <Script src="/soham-festive.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
