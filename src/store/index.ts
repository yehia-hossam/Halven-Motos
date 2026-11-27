"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartItem, Kind, Product } from "@/types";

/**
 * One store, two kinds of state:
 *  - persisted (cart, wishlist, compare, recent, coupon) → localStorage under "halven-store"
 *  - ephemeral UI (drawers, overlays, quick view, toasts) → never persisted
 * `skipHydration` avoids SSR mismatches; <Providers/> rehydrates after mount.
 */
interface State {
  cart: CartItem[]; wishlist: string[]; compare: string[]; recent: string[]; coupon: string | null;
  cartOpen: boolean; searchOpen: boolean; navOpen: boolean; quickView: Product | null;
  toasts: { id: number; msg: string }[];
  addToCart: (i: Omit<CartItem, "id">) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  updateVariant: (id: string, v: { color?: string; size?: string }) => void;
  clearCart: () => void;
  setCoupon: (c: string | null) => void;
  toggleWishlist: (kind: Kind, slug: string) => void;
  toggleCompare: (slug: string) => void;
  clearCompare: () => void;
  addRecent: (kind: Kind, slug: string) => void;
  setUI: (p: Partial<Pick<State, "cartOpen" | "searchOpen" | "navOpen" | "quickView">>) => void;
  toast: (msg: string) => void;
}

export const itemId = (kind: Kind, slug: string, color: string, size?: string) => `${kind}:${slug}:${color}:${size ?? ""}`;
export const wishKey = (kind: Kind, slug: string) => `${kind}:${slug}`;
let toastId = 0;

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      cart: [], wishlist: [], compare: [], recent: [], coupon: null,
      cartOpen: false, searchOpen: false, navOpen: false, quickView: null, toasts: [],
      addToCart: (i) => {
        const id = itemId(i.kind, i.slug, i.color, i.size);
        const existing = get().cart.find((c) => c.id === id);
        set({ cart: existing ? get().cart.map((c) => (c.id === id ? { ...c, qty: c.qty + i.qty } : c)) : [...get().cart, { ...i, id }] });
      },
      setQty: (id, qty) => set({ cart: get().cart.map((c) => (c.id === id ? { ...c, qty: Math.max(1, Math.min(10, qty)) } : c)) }),
      removeFromCart: (id) => set({ cart: get().cart.filter((c) => c.id !== id) }),
      updateVariant: (id, v) => {
        const cur = get().cart.find((c) => c.id === id); if (!cur) return;
        const next = { ...cur, ...v }; next.id = itemId(next.kind, next.slug, next.color, next.size);
        // Merge with an existing line if the new variant already exists in the cart.
        const others = get().cart.filter((c) => c.id !== id);
        const dupe = others.find((c) => c.id === next.id);
        set({ cart: dupe ? others.map((c) => (c.id === next.id ? { ...c, qty: c.qty + next.qty } : c)) : get().cart.map((c) => (c.id === id ? next : c)) });
      },
      clearCart: () => set({ cart: [], coupon: null }),
      setCoupon: (coupon) => set({ coupon }),
      toggleWishlist: (kind, slug) => {
        const k = wishKey(kind, slug); const has = get().wishlist.includes(k);
        set({ wishlist: has ? get().wishlist.filter((w) => w !== k) : [...get().wishlist, k] });
        get().toast(has ? "Removed from wishlist" : "Saved to wishlist");
      },
      toggleCompare: (slug) => {
        const list = get().compare;
        if (list.includes(slug)) { set({ compare: list.filter((s) => s !== slug) }); get().toast("Removed from comparison"); }
        else if (list.length >= 3) get().toast("You can compare up to 3 motorcycles");
        else { set({ compare: [...list, slug] }); get().toast("Added to comparison"); }
      },
      clearCompare: () => set({ compare: [] }),
      addRecent: (kind, slug) => set({ recent: [wishKey(kind, slug), ...get().recent.filter((r) => r !== wishKey(kind, slug))].slice(0, 8) }),
      setUI: (p) => set(p),
      toast: (msg) => {
        const id = ++toastId;
        set({ toasts: [...get().toasts, { id, msg }] });
        setTimeout(() => set({ toasts: get().toasts.filter((t) => t.id !== id) }), 2800);
      },
    }),
    {
      name: "halven-store", storage: createJSONStorage(() => localStorage), skipHydration: true,
      partialize: (s) => ({ cart: s.cart, wishlist: s.wishlist, compare: s.compare, recent: s.recent, coupon: s.coupon }),
    }
  )
);
