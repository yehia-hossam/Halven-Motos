// SERVICE LAYER — all functions are async on purpose. To connect a real backend,
// replace the bodies with fetch()/ORM calls (e.g. `await db.motorcycle.findMany()`); callers stay unchanged.
import { motorcycles } from "@/data/motorcycles";
import { accessories } from "@/data/accessories";
import type { Accessory, Kind, Motorcycle, Product } from "@/types";

export async function getMotorcycles(): Promise<Motorcycle[]> { return motorcycles; }
export async function getMotorcycleBySlug(slug: string) { return motorcycles.find((m) => m.slug === slug) ?? null; }
export async function getAccessories(): Promise<Accessory[]> { return accessories; }
export async function getAccessoryBySlug(slug: string) { return accessories.find((a) => a.slug === slug) ?? null; }

/** Synchronous lookup used by client-side stores (cart/wishlist) that must resolve products instantly. */
export function findProduct(kind: Kind, slug: string): Product | undefined {
  return (kind === "motorcycle" ? motorcycles : accessories).find((p) => p.slug === slug);
}
export const allProducts = (): Product[] => [...motorcycles, ...accessories];

/** Live search across both catalogs. Replace with a search endpoint (Algolia, Meilisearch, SQL ILIKE...). */
export async function searchProducts(query: string): Promise<Product[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return allProducts().filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(q));
}
