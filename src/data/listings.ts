import type { StaticImageData } from "next/image";

/**
 * Shared listing card shape. Portfolio data lives in properties.generated.ts
 * and is adapted via toListing() in lib/properties.ts.
 */
export type ListingStatus = "Active" | "New" | "Coming Soon" | "Pending" | "Under Contract" | "Sold";

export type Listing = {
  id: string;
  address: string;
  city: string;
  /** Display price, e.g. "$1,332,000" */
  price: string;
  beds?: number;
  baths?: number;
  sqft?: number;
  /** For land listings that publish acreage instead of beds/baths. */
  acres?: number;
  status: ListingStatus;
  description?: string;
  images: { src: StaticImageData; alt: string }[];
  /** Listing detail page (internal or external). */
  url: string;
};

/** "4 BD · 4 BA · 4,095 SQ FT" / "0.4 ACRES" — only the facts that exist. */
export function listingFacts(l: Listing) {
  const parts: string[] = [];
  if (l.beds != null) parts.push(`${l.beds} BD`);
  if (l.baths != null) parts.push(`${l.baths} BA`);
  if (l.sqft != null) parts.push(`${l.sqft.toLocaleString("en-US")} SQ FT`);
  if (l.acres != null) parts.push(`${l.acres} ACRES`);
  return parts.join(" · ");
}
