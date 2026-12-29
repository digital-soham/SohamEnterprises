/**
 * Centralized site URL, environment flags, and canonical business NAP details
 * for Soham Enterprises. Update NEXT_PUBLIC_SITE_URL when connecting a custom domain.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://sohamenterprises.vercel.app"
).replace(/\/+$/, "");

export const IS_PREVIEW_DEPLOYMENT =
  process.env.VERCEL_ENV === "preview" ||
  process.env.NEXT_PUBLIC_NOINDEX === "true";

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID || "G-89V4BDRRTS";

export const GSC_VERIFICATION_TOKEN =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
  "flwnhzq7zw7EQOfd9DXR9W21XmVkSL23PjVR6d8Wpe4";

export const BUSINESS_INFO = {
  name: "Soham Enterprises",
  legalName: "Soham Enterprises",
  foundedYear: "2014",
  foundingDate: "2014-06-03",
  email: "sohamessentialoilsofficial@gmail.com",
  address: {
    streetAddress: "20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi",
    locality: "Mumbai",
    region: "Maharashtra",
    postalCode: "400002",
    country: "IN",
    full: "20/24 Old Hanuman Lane, 2nd Floor, Near K M Chavan Tailor, Kalbadevi, Mumbai, Maharashtra 400002, India",
  },
  hours: {
    display: "Monday to Saturday, 11:30 AM – 6:00 PM (Closed Sundays)",
    opens: "11:30",
    closes: "18:00",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  },
  geo: {
    latitude: 18.948604,
    longitude: 72.828613,
  },
  mapsUrl: "https://maps.google.com/maps?cid=4273157469694114729",
  serviceAreas: [
    "Mumbai",
    "Thane",
    "Navi Mumbai",
    "Palghar",
    "Maharashtra",
    "India",
  ],
} as const;

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}
