export interface Color { name: string; hex: string }
export type Kind = "motorcycle" | "accessory";

interface BaseProduct {
  id: string; slug: string; name: string; category: string;
  price: number; originalPrice?: number; colors: Color[];
  rating: number; reviews: number; stock: number; description: string;
}
export interface Dimensions { length: number; width: number; height: number; wheelbase: number; seatHeight: number }
export interface Motorcycle extends BaseProduct {
  kind: "motorcycle"; brand: string; cc: number; hp: number; torque: number; topSpeed: number;
  acceleration: number; weight: number; fuel: number; engine: string; dims: Dimensions; features: string[];
}
export interface Accessory extends BaseProduct {
  kind: "accessory"; sizes?: string[]; specs: Record<string, string>;
}
export type Product = Motorcycle | Accessory;

export interface Category { slug: string; name: string; blurb: string; color: string }
export interface JournalArticle {
  slug: string; title: string; excerpt: string; category: string; author: string;
  date: string; readingMinutes: number; accent: string; body: string[];
}
export interface CartItem { id: string; kind: Kind; slug: string; color: string; size?: string; qty: number }
export interface Order {
  id: string; date: string; status: "Processing" | "Shipped" | "Delivered"; total: number; items: string[];
}
