"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { GitCompareArrows, Heart, ShieldCheck, Star, Truck } from "lucide-react";
import { Accordion, Badge, Breadcrumbs, Button, Container, Tabs } from "@/components/ui";
import { QtyStepper } from "@/components/cart/CartDrawer";
import { ProductImage } from "./art";
import { ProductCard } from "./ProductCard";
import { allProducts, findProduct } from "@/services/products.service";
import { useStore, wishKey } from "@/store";
import { site } from "@/config/site";
import { cn, discountPct, formatPrice } from "@/lib/utils";
import type { Motorcycle, Product } from "@/types";

const SpecTable = ({ rows }: { rows: [string, string][] }) => (
  <dl className="grid gap-x-10 sm:grid-cols-2">{rows.map(([k, v]) => <div key={k} className="flex justify-between border-b border-ink/10 py-3 text-sm"><dt className="text-ink/60">{k}</dt><dd className="font-bold">{v}</dd></div>)}</dl>
);

function bikeTabs(m: Motorcycle) {
  return [
    { label: "Overview", content: <div><p className="max-w-2xl leading-relaxed text-ink/75">{m.description}</p><ul className="mt-6 grid gap-2 sm:grid-cols-2">{m.features.map((f) => <li key={f} className="flex items-center gap-2 text-sm font-semibold"><span className="h-2 w-2 rounded-full bg-accent" />{f}</li>)}</ul></div> },
    { label: "Engine", content: <SpecTable rows={[["Engine", m.engine], ["Capacity", m.cc ? `${m.cc} cc` : "Electric"], ["Power", `${m.hp} hp`], ["Torque", `${m.torque} Nm`], ["Brand", m.brand], ["Fuel capacity", m.fuel ? `${m.fuel} L` : "17.3 kWh battery"]]} /> },
    { label: "Performance", content: <SpecTable rows={[["Top speed", `${m.topSpeed} km/h`], ["0–100 km/h", `${m.acceleration} s`], ["Power", `${m.hp} hp`], ["Torque", `${m.torque} Nm`], ["Power-to-weight", `${(m.hp / m.weight * 1000).toFixed(0)} hp/tonne`]]} /> },
    { label: "Dimensions", content: <SpecTable rows={[["Length", `${m.dims.length} mm`], ["Width", `${m.dims.width} mm`], ["Height", `${m.dims.height} mm`], ["Wheelbase", `${m.dims.wheelbase} mm`], ["Seat height", `${m.dims.seatHeight} mm`], ["Weight", `${m.weight} kg`]]} /> },
  ];
}

export function ProductDetail({ product }: { product: Product }) {
  const [ci, setCi] = useState(0); const [view, setView] = useState(0); const [qty, setQty] = useState(1);
  const [size, setSize] = useState(product.kind === "accessory" ? product.sizes?.[1] ?? product.sizes?.[0] : undefined);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const { wishlist, compare, toggleWishlist, toggleCompare, addToCart, addRecent, recent, toast, setUI } = useStore();
  const stage = useRef<HTMLDivElement>(null); const isBike = product.kind === "motorcycle"; const pct = discountPct(product.price, product.originalPrice);
  useEffect(() => { addRecent(product.kind, product.slug); }, [product.kind, product.slug, addRecent]);

  const related = useMemo(() => allProducts().filter((p) => p.kind === product.kind && p.slug !== product.slug).sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category)).slice(0, 3), [product]);
  const recentItems = recent.map((k) => { const [kind, slug] = k.split(":"); return findProduct(kind as Product["kind"], slug); }).filter((p): p is Product => !!p && p.slug !== product.slug).slice(0, 3);
  const liked = wishlist.includes(wishKey(product.kind, product.slug));
  const stockLabel = product.stock === 0 ? "Out of stock" : product.stock < 6 ? `Only ${product.stock} left` : "In stock";

  const add = () => { addToCart({ kind: product.kind, slug: product.slug, color: product.colors[ci].name, size, qty }); toast(`${product.name} added to cart`); setUI({ cartOpen: true }); };
  const onMove = (e: React.MouseEvent) => { const r = stage.current!.getBoundingClientRect(); setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }); };

  return (
    <div className="pt-28 sm:pt-36">
      <Container>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: isBike ? "Motorcycles" : "Accessories", href: isBike ? "/shop" : "/accessories" }, { label: product.name }]} />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <div ref={stage} onMouseMove={onMove} onMouseLeave={() => setZoom(null)} className="relative cursor-zoom-in overflow-hidden rounded-3xl">
              <div key={`${ci}-${view}`} className="fade-swap transition-transform duration-300" style={zoom ? { transform: "scale(1.7)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}>
                <ProductImage product={product} colorIndex={ci} view={view} className="aspect-[4/3]" />
              </div>
              {pct > 0 && <div className="absolute left-4 top-4"><Badge tone="red">-{pct}%</Badge></div>}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[0, 1, 2].map((v) => <button key={v} aria-label={`Show image ${v + 1}`} aria-pressed={view === v} onClick={() => setView(v)} className={cn("overflow-hidden rounded-2xl ring-offset-2 transition", view === v ? "ring-2 ring-ink" : "opacity-70 hover:opacity-100")}><ProductImage product={product} colorIndex={ci} view={v} className="aspect-[4/3]" /></button>)}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-steel">{product.category}</p>
            <h1 className="font-display mt-3 text-[clamp(2.6rem,6vw,5rem)]">{product.name}</h1>
            <p className="mt-4 flex items-center gap-2 text-sm"><Star size={16} className="fill-accent text-accent" /><b>{product.rating}</b><span className="text-ink/50">({product.reviews} reviews)</span></p>
            <div className="mt-6 flex items-baseline gap-3"><span className="text-4xl font-extrabold">{formatPrice(product.price)}</span>{product.originalPrice && <span className="text-lg text-ink/40 line-through">{formatPrice(product.originalPrice)}</span>}</div>
            <p className="mt-6 leading-relaxed text-ink/70">{product.description}</p>

            <p className="mt-8 text-xs font-bold uppercase tracking-wider">{isBike ? "Paint" : "Color"}: <span className="font-normal">{product.colors[ci].name}</span></p>
            <div className="mt-3 flex gap-3" role="radiogroup" aria-label="Color">{product.colors.map((c, i) => <button key={c.name} role="radio" aria-checked={i === ci} aria-label={c.name} title={c.name} onClick={() => setCi(i)} className={cn("h-10 w-10 rounded-full border border-black/20 transition hover:scale-110", i === ci && "ring-2 ring-ink ring-offset-2")} style={{ background: c.hex }} />)}</div>

            {product.kind === "accessory" && product.sizes && (<><p className="mt-6 text-xs font-bold uppercase tracking-wider">Size</p>
              <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Size">{product.sizes.map((s) => <button key={s} role="radio" aria-checked={s === size} onClick={() => setSize(s)} className={cn("min-w-12 rounded-full border px-4 py-2 text-sm font-semibold", s === size ? "border-ink bg-ink text-white" : "border-ink/20")}>{s}</button>)}</div></>)}

            <p className={cn("mt-6 text-sm font-bold", product.stock === 0 ? "text-red-600" : product.stock < 6 ? "text-orange-600" : "text-green-700")}>● {stockLabel}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <QtyStepper value={qty} onChange={setQty} max={Math.min(10, product.stock || 1)} />
              <Button size="lg" disabled={product.stock === 0} onClick={add} className="flex-1 sm:flex-none">Add to cart · {formatPrice(product.price * qty)}</Button>
              <button aria-label="Toggle wishlist" aria-pressed={liked} onClick={() => toggleWishlist(product.kind, product.slug)} className="grid h-12 w-12 place-items-center rounded-full border border-ink/20 hover:bg-ink/5"><Heart className={liked ? "fill-red-500 text-red-500" : ""} size={18} /></button>
              {isBike && <button aria-label="Compare" aria-pressed={compare.includes(product.slug)} onClick={() => toggleCompare(product.slug)} className={cn("grid h-12 w-12 place-items-center rounded-full border border-ink/20", compare.includes(product.slug) && "bg-accent")}><GitCompareArrows size={18} /></button>}
            </div>
            <div className="mt-8 grid gap-3 text-sm sm:grid-cols-2">
              <p className="flex gap-3 rounded-2xl bg-white p-4"><Truck className="shrink-0" size={20} />{isBike ? site.delivery : "Free shipping over $200. Delivered in 3–5 business days."}</p>
              <p className="flex gap-3 rounded-2xl bg-white p-4"><ShieldCheck className="shrink-0" size={20} />{isBike ? site.warranty : "30-day returns and a 2-year manufacturer warranty."}</p>
            </div>
          </div>
        </div>

        <div className="mt-20">
          {isBike ? <Tabs tabs={bikeTabs(product)} /> : (
            <Accordion items={[{ title: "Specifications", body: <SpecTable rows={Object.entries((product as Extract<Product, { kind: "accessory" }>).specs)} /> }, { title: "Description", body: product.description }, { title: "Shipping & returns", body: "Orders ship within 24 hours. Free returns within 30 days on unused items in original packaging." }]} />)}
        </div>

        <section className="mt-24" aria-labelledby="related"><h2 id="related" className="font-display text-4xl sm:text-5xl">You may also like</h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{related.map((p) => <ProductCard key={p.slug} product={p} />)}</div></section>
        {recentItems.length > 0 && <section className="mt-24" aria-labelledby="recent"><h2 id="recent" className="font-display text-4xl sm:text-5xl">Recently viewed</h2>
          <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">{recentItems.map((p) => <ProductCard key={p.slug} product={p} />)}</div></section>}
      </Container>
      <div className="h-24" />
    </div>
  );
}
