"use client";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { Button, Container, EmptyState } from "@/components/ui";
import { ProductImage } from "./art";
import { productHref } from "./ProductCard";
import { findProduct } from "@/services/products.service";
import { useStore } from "@/store";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export function WishlistView() {
  const { wishlist, toggleWishlist, addToCart, toast, setUI } = useStore();
  const items = wishlist.map((k) => { const [kind, slug] = k.split(":"); return findProduct(kind as Product["kind"], slug); }).filter((p): p is Product => !!p);
  if (!items.length) return <Container><EmptyState title="No saved items" text="Tap the heart on any product to save it here." action={<Button href="/shop">Browse motorcycles</Button>} /></Container>;
  return (
    <Container className="grid gap-x-6 gap-y-12 pb-24 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <article key={p.kind + p.slug}>
          <Link href={productHref(p)}><ProductImage product={p} className="aspect-[4/3] rounded-3xl" /></Link>
          <div className="mt-4 flex justify-between"><h3 className="text-lg font-extrabold uppercase">{p.name}</h3><span className="font-extrabold">{formatPrice(p.price)}</span></div>
          <div className="mt-3 flex gap-2">
            <Button size="sm" onClick={() => { addToCart({ kind: p.kind, slug: p.slug, color: p.colors[0].name, size: p.kind === "accessory" ? p.sizes?.[1] ?? p.sizes?.[0] : undefined, qty: 1 }); toast("Added to cart"); setUI({ cartOpen: true }); }}>Add to cart</Button>
            <Button size="sm" variant="outline" onClick={() => toggleWishlist(p.kind, p.slug)}><Trash2 size={14} />Remove</Button>
          </div>
        </article>))}
    </Container>
  );
}
