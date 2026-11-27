import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { motorcycles } from "@/data/motorcycles";
import { accessories } from "@/data/accessories";
import { journalArticles } from "@/data/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/accessories", "/compare", "/about", "/contact", "/journal", "/cart", "/wishlist"];
  return [...pages.map((p) => p), ...motorcycles.map((m) => `/motorcycles/${m.slug}`), ...accessories.map((a) => `/accessories/${a.slug}`), ...journalArticles.map((j) => `/journal/${j.slug}`)]
    .map((p) => ({ url: `${site.url}${p}` }));
}
