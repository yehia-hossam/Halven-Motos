"use client";
import Link from "next/link";
import { useState } from "react";
import { Eye, GitCompareArrows, Heart, ShoppingBag, Star } from "lucide-react";
import { cn, discountPct, formatPrice } from "@/lib/utils";
import { useStore, wishKey } from "@/store";
import { Badge } from "@/components/ui";
import { ProductImage } from "./art";
import type { Product } from "@/types";

export const productHref = (p: Product) => (p.kind === "motorcycle" ? `/motorcycles/${p.slug}` : `/accessories/${p.slug}`);

export function ColorDots({ product, value, onChange }: { product: Product; value: number; onChange?: (i: number) => void }) {
  return (
    <div className="flex items-center gap-1.5" role="radiogroup" aria-label="Color">
      {product.colors.map((c, i) => (
        <button key={c.name} type="button" role="radio" aria-checked={i === value} aria-label={c.name} title={c.name} onClick={(e) => { e.preventDefault(); onChange?.(i); }}
          className={cn("h-4 w-4 rounded-full border border-black/20 transition", i === value && "ring-2 ring-ink ring-offset-2")} style={{ background: c.hex }} />
      ))}
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const [ci, setCi] = useState(0);
  const { wishlist, compare, toggleWishlist, toggleCompare, addToCart, setUI, toast } = useStore();
  const liked = wishlist.includes(wishKey(product.kind, product.slug));
  const pct = discountPct(product.price, product.originalPrice);
  const isBike = product.kind === "motorcycle";
  const add = () => {
    addToCart({ kind: product.kind, slug: product.slug, color: product.colors[ci].name, size: product.kind === "accessory" ? product.sizes?.[1] ?? product.sizes?.[0] : undefined, qty: 1 });
    toast(`${product.name} added to cart`); setUI({ cartOpen: true });
  };
  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden rounded-3xl">
        <Link href={productHref(product)} aria-label={`View ${product.name}`}>
          <ProductImage product={product} colorIndex={ci} className="aspect-[4/3] transition duration-700 group-hover:scale-[1.04]" />
        </Link>
        <div className="absolute left-3 top-3 flex gap-1.5">{pct > 0 && <Badge tone="red">-{pct}%</Badge>}{product.stock < 6 && <Badge tone="dark">Low stock</Badge>}</div>
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button aria-label="Toggle wishlist" aria-pressed={liked} onClick={() => toggleWishlist(product.kind, product.slug)} className="grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow hover:bg-white">
            <Heart size={16} className={liked ? "fill-red-500 text-red-500" : ""} /></button>
          <button aria-label="Quick view" onClick={() => setUI({ quickView: product })} className="grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow hover:bg-white sm:translate-x-12 sm:opacity-0 sm:transition sm:group-hover:translate-x-0 sm:group-hover:opacity-100"><Eye size={16} /></button>
          {isBike && <button aria-label="Compare" aria-pressed={compare.includes(product.slug)} onClick={() => toggleCompare(product.slug)}
            className={cn("grid h-9 w-9 place-items-center rounded-full shadow sm:translate-x-12 sm:opacity-0 sm:transition sm:delay-75 sm:group-hover:translate-x-0 sm:group-hover:opacity-100", compare.includes(product.slug) ? "bg-accent" : "bg-white/90 hover:bg-white")}><GitCompareArrows size={16} /></button>}
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-widest text-ink/50">{product.category}</p>
          <h3 className="mt-1 text-lg font-extrabold uppercase leading-tight"><Link href={productHref(product)} className="hover:underline">{product.name}</Link></h3>
        </div>
        <div className="text-right"><p className="font-extrabold">{formatPrice(product.price)}</p>{product.originalPrice && <p className="text-xs text-ink/40 line-through">{formatPrice(product.originalPrice)}</p>}</div>
      </div>
      <p className="mt-1 flex items-center gap-1 text-xs text-ink/60"><Star size={12} className="fill-accent text-accent" />{product.rating} ({product.reviews})
        {isBike && <span className="ml-2">· {product.cc ? `${product.cc} cc` : "Electric"} · {product.hp} hp</span>}</p>
      <div className="mt-3 flex items-center justify-between gap-3"><ColorDots product={product} value={ci} onChange={setCi} />
        <button onClick={add} className="flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-accent hover:text-ink"><ShoppingBag size={14} />Add</button></div>
    </article>
  );
}
