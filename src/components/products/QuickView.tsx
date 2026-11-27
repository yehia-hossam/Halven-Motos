"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Overlay, CloseButton, Button } from "@/components/ui";
import { useStore } from "@/store";
import { formatPrice } from "@/lib/utils";
import { ProductImage } from "./art";
import { ColorDots, productHref } from "./ProductCard";

export function QuickView() {
  const { quickView: p, setUI, addToCart, toast } = useStore();
  const [ci, setCi] = useState(0); const [last, setLast] = useState(p);
  useEffect(() => { if (p) { setLast(p); setCi(0); } }, [p]);
  const show = p ?? last;
  return (
    <Overlay open={!!p} onClose={() => setUI({ quickView: null })} label="Quick view" className="w-full max-w-4xl rounded-3xl">
      {show && (
        <div className="grid md:grid-cols-2">
          <ProductImage product={show} colorIndex={ci} className="aspect-[4/3] md:aspect-auto md:min-h-[420px]" />
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between"><p className="text-xs font-bold uppercase tracking-widest text-ink/50">{show.category}</p><CloseButton onClick={() => setUI({ quickView: null })} /></div>
            <h2 className="mt-2 text-3xl font-extrabold uppercase">{show.name}</h2>
            <p className="mt-2 text-2xl font-extrabold">{formatPrice(show.price)}</p>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">{show.description}</p>
            <p className="mt-5 text-xs font-bold uppercase tracking-wider">Color: <span className="font-normal">{show.colors[ci]?.name}</span></p>
            <div className="mt-2"><ColorDots product={show} value={ci} onChange={setCi} /></div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => { addToCart({ kind: show.kind, slug: show.slug, color: show.colors[ci].name, size: show.kind === "accessory" ? show.sizes?.[1] ?? show.sizes?.[0] : undefined, qty: 1 }); toast("Added to cart"); setUI({ quickView: null, cartOpen: true }); }}>Add to cart</Button>
              <Link href={productHref(show)} onClick={() => setUI({ quickView: null })} className="inline-flex items-center rounded-full border border-ink/25 px-6 py-3 text-xs font-semibold uppercase tracking-wide hover:bg-ink hover:text-white">Full details</Link>
            </div>
          </div>
        </div>
      )}
    </Overlay>
  );
}
