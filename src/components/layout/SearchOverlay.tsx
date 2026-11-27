"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { CloseButton, Overlay } from "@/components/ui";
import { ProductImage } from "@/components/products/art";
import { productHref } from "@/components/products/ProductCard";
import { searchProducts } from "@/services/products.service";
import { useStore } from "@/store";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export function SearchOverlay() {
  const { searchOpen, setUI } = useStore(); const [q, setQ] = useState(""); const [res, setRes] = useState<Product[]>([]);
  const input = useRef<HTMLInputElement>(null); const close = () => { setUI({ searchOpen: false }); setQ(""); };
  useEffect(() => { let live = true; searchProducts(q).then((r) => live && setRes(r.slice(0, 8))); return () => { live = false; }; }, [q]);
  useEffect(() => { if (searchOpen) setTimeout(() => input.current?.focus(), 450); }, [searchOpen]);
  return (
    <Overlay open={searchOpen} onClose={close} side="top" label="Search" className="w-full">
      <div className="mx-auto max-w-4xl px-5 pb-10 pt-8">
        <div className="flex items-center gap-4 border-b-2 border-ink pb-4">
          <Search /><input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search motorcycles and gear…" aria-label="Search" className="w-full bg-transparent text-2xl font-bold outline-none sm:text-4xl" />
          <CloseButton onClick={close} />
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {res.map((p) => (
            <Link key={p.kind + p.slug} href={productHref(p)} onClick={close} className="flex items-center gap-4 rounded-2xl p-2 hover:bg-ink/5">
              <ProductImage product={p} className="h-16 w-20 shrink-0 rounded-xl" />
              <div className="min-w-0"><p className="truncate text-sm font-extrabold uppercase">{p.name}</p><p className="text-xs text-ink/60">{p.category} · {formatPrice(p.price)}</p></div>
            </Link>
          ))}
        </div>
        {q && res.length === 0 && <p className="py-10 text-center text-ink/60">No results for “{q}”. Try “helmet” or “sport”.</p>}
        {!q && <p className="py-8 text-sm text-ink/60">Popular: {["Apex", "Helmet", "Electric", "Gloves"].map((s) => <button key={s} onClick={() => setQ(s)} className="mr-2 rounded-full border border-ink/20 px-3 py-1 hover:bg-ink hover:text-white">{s}</button>)}</p>}
      </div>
    </Overlay>
  );
}
