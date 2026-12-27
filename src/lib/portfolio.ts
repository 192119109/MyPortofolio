import { head, put } from "@vercel/blob";
import { unstable_cache } from "next/cache";
import defaultPortfolioData from "@/data/portfolio.json";
import type { PortfolioData } from "@/types/portfolio";

export const PORTFOLIO_BLOB_PATH = "portfolio-content.json";
export const PORTFOLIO_CACHE_TAG = "portfolio-content";

export function getDefaultPortfolioData(): PortfolioData {
  return defaultPortfolioData as PortfolioData;
}

async function fetchPortfolioFromBlob(): Promise<{
  data: PortfolioData;
  source: "blob" | "local";
  blobUrl?: string;
}> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return { data: getDefaultPortfolioData(), source: "local" };
  }

  try {
    const blob = await head(PORTFOLIO_BLOB_PATH);
    // Add cache-busting timestamp based on uploadedAt so CDN always serves the latest saved version
    const version = blob.uploadedAt ? new Date(blob.uploadedAt).getTime() : Date.now();
    const res = await fetch(`${blob.url}?v=${version}`, { cache: "no-store" });
    if (!res.ok) {
      return { data: getDefaultPortfolioData(), source: "local" };
    }
    const parsed = (await res.json()) as PortfolioData;
    return { data: parsed, source: "blob", blobUrl: blob.url };
  } catch {
    // Blob does not exist yet or network issue -> fall back to bundled default JSON
    return { data: getDefaultPortfolioData(), source: "local" };
  }
}

const getCachedPortfolioDataProd = unstable_cache(
  async (): Promise<PortfolioData> => {
    const result = await fetchPortfolioFromBlob();
    return result.data;
  },
  [PORTFOLIO_CACHE_TAG],
  {
    tags: [PORTFOLIO_CACHE_TAG],
    revalidate: 60,
  }
);

/**
 * Reader for public portfolio pages.
 * - In local development: always fetches fresh data from Vercel Blob so edits are visible immediately.
 * - In production: cached for 60s and invalidated immediately on Save via revalidateTag(..., { expire: 0 }).
 */
export async function getCachedPortfolioData(): Promise<PortfolioData> {
  if (process.env.NODE_ENV === "development") {
    const result = await fetchPortfolioFromBlob();
    return result.data;
  }
  return getCachedPortfolioDataProd();
}

/**
 * Fresh (uncached) reader for the /admin editor so the admin always edits the latest cloud data.
 */
export async function getFreshPortfolioData() {
  return fetchPortfolioFromBlob();
}

/**
 * Saves portfolio JSON to Vercel Blob (overwriting the single canonical file).
 */
export async function savePortfolioToBlob(data: PortfolioData) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error(
      "BLOB_READ_WRITE_TOKEN belum diatur. Pastikan token Vercel Blob tersedia di .env.local atau Environment Variables Vercel."
    );
  }

  const blob = await put(PORTFOLIO_BLOB_PATH, JSON.stringify(data, null, 2), {
    access: "public",
    contentType: "application/json",
    allowOverwrite: true,
    addRandomSuffix: false,
    cacheControlMaxAge: 0,
  });

  return blob;
}
