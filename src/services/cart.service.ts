import { site } from "@/config/site";
import { storage } from "@/lib/storage";
import { findProduct } from "./products.service";
import type { CartItem, Product } from "@/types";

export interface CartLine { item: CartItem; product: Product }
export interface CartTotals { subtotal: number; savings: number; discount: number; shipping: number; total: number }

export const resolveLines = (items: CartItem[]): CartLine[] =>
  items.flatMap((item) => { const product = findProduct(item.kind, item.slug); return product ? [{ item, product }] : []; });

/** Pure totals calculation. Move server-side (never trust the client) when payments are added. */
export function calcTotals(items: CartItem[], coupon: string | null): CartTotals {
  const lines = resolveLines(items);
  const subtotal = lines.reduce((s, l) => s + l.product.price * l.item.qty, 0);
  const savings = lines.reduce((s, l) => s + ((l.product.originalPrice ?? l.product.price) - l.product.price) * l.item.qty, 0);
  const discount = coupon ? Math.round(subtotal * (site.coupons[coupon] ?? 0)) : 0;
  const gearTotal = lines.filter((l) => l.product.kind === "accessory").reduce((s, l) => s + l.product.price * l.item.qty, 0);
  const shipping = gearTotal === 0 || gearTotal >= site.shipping.freeOver ? 0 : site.shipping.flat;
  return { subtotal, savings, discount, shipping, total: subtotal - discount + shipping };
}

export const validateCoupon = (code: string) => (site.coupons[code.trim().toUpperCase()] ? code.trim().toUpperCase() : null);

/** Reads the persisted cart. When a backend exists, fetch `/api/cart` here. */
export async function getCart(): Promise<CartItem[]> {
  return storage.get<{ state?: { cart?: CartItem[] } }>("halven-store", {}).state?.cart ?? [];
}

export interface OrderInput { customer: Record<string, string>; items: CartItem[]; coupon: string | null; payment: string }
/** Mock order creation. Replace with POST /api/orders and a payment-intent call (Stripe, etc.). */
export async function createOrder(input: OrderInput) {
  await new Promise((r) => setTimeout(r, 900));
  return { id: `HM-${Math.floor(20000 + Math.random() * 79999)}`, total: calcTotals(input.items, input.coupon).total, email: input.customer.email };
}
