"use client";
import Link from "next/link";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Button, Container, EmptyState } from "@/components/ui";
import { ProductImage } from "@/components/products/art";
import { productHref } from "@/components/products/ProductCard";
import { QtyStepper } from "./CartDrawer";
import { calcTotals, resolveLines, validateCoupon } from "@/services/cart.service";
import { useStore } from "@/store";
import { formatPrice } from "@/lib/utils";
import type { CartItem, Product } from "@/types";

export function OrderSummary({ items, coupon, children }: { items: CartItem[]; coupon: string | null; children?: React.ReactNode }) {
  const t = calcTotals(items, coupon);
  const row = (l: string, v: string, cls = "") => <div className={`flex justify-between ${cls}`}><span>{l}</span><span>{v}</span></div>;
  return (
    <aside className="h-fit rounded-3xl bg-white p-6 sm:p-8">
      <h2 className="text-xl font-extrabold uppercase">Order summary</h2>
      <div className="mt-6 space-y-3 text-sm">
        {row("Subtotal", formatPrice(t.subtotal))}
        {t.savings > 0 && row("Included savings", `-${formatPrice(t.savings)}`, "text-ink/50")}
        {t.discount > 0 && row(`Coupon ${coupon}`, `-${formatPrice(t.discount)}`, "text-green-700")}
        {row("Shipping (estimate)", t.shipping ? formatPrice(t.shipping) : "Free")}
        {row("Total", formatPrice(t.total), "border-t border-ink/10 pt-4 text-xl font-extrabold")}
      </div>{children}
    </aside>
  );
}

export function CouponBox() {
  const { coupon, setCoupon, toast } = useStore(); const [v, setV] = useState(""); const [err, setErr] = useState("");
  const apply = () => { const c = validateCoupon(v); if (!c) return setErr("Invalid coupon. Try HALVEN10."); setErr(""); setCoupon(c); setV(""); toast(`Coupon ${c} applied`); };
  return (
    <div className="mt-6">
      {coupon ? <p className="flex justify-between rounded-xl bg-green-50 p-3 text-sm text-green-800">Coupon {coupon} applied<button onClick={() => setCoupon(null)} className="font-bold underline">Remove</button></p> : (
        <><div className="flex gap-2"><input value={v} onChange={(e) => setV(e.target.value)} aria-label="Coupon code" placeholder="Coupon code" className="min-w-0 flex-1 rounded-full border border-ink/15 px-4 py-2.5 text-sm uppercase outline-none focus:border-ink" /><Button variant="dark" size="sm" onClick={apply}>Apply</Button></div>
          {err && <p role="alert" className="mt-2 text-xs text-red-600">{err}</p>}</>)}
    </div>
  );
}

function VariantSelect({ product, item }: { product: Product; item: CartItem }) {
  const updateVariant = useStore((s) => s.updateVariant);
  const sel = "rounded-full border border-ink/20 bg-white px-3 py-1.5 text-xs";
  return (
    <div className="mt-2 flex flex-wrap gap-2">
      <select aria-label="Color" value={item.color} onChange={(e) => updateVariant(item.id, { color: e.target.value })} className={sel}>{product.colors.map((c) => <option key={c.name}>{c.name}</option>)}</select>
      {product.kind === "accessory" && product.sizes && <select aria-label="Size" value={item.size} onChange={(e) => updateVariant(item.id, { size: e.target.value })} className={sel}>{product.sizes.map((s) => <option key={s}>{s}</option>)}</select>}
    </div>
  );
}

export function CartView() {
  const { cart, coupon, setQty, removeFromCart, clearCart } = useStore(); const lines = resolveLines(cart);
  if (!lines.length) return <Container><EmptyState title="Your cart is empty" text="Your next adventure starts with a single click." action={<Button href="/shop">Continue shopping</Button>} /></Container>;
  return (
    <Container className="grid gap-10 pb-24 lg:grid-cols-[1fr_400px]">
      <div>
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {lines.map(({ item, product }) => (
            <li key={item.id} className="flex flex-col gap-5 py-6 sm:flex-row">
              <Link href={productHref(product)} className="sm:w-48 sm:shrink-0"><ProductImage product={product} colorIndex={Math.max(0, product.colors.findIndex((c) => c.name === item.color))} className="aspect-[4/3] rounded-2xl" /></Link>
              <div className="flex flex-1 flex-col justify-between gap-4">
                <div className="flex justify-between gap-4"><div><p className="text-xs uppercase tracking-widest text-ink/50">{product.category}</p><Link href={productHref(product)} className="text-xl font-extrabold uppercase hover:underline">{product.name}</Link><VariantSelect product={product} item={item} /></div>
                  <p className="text-lg font-extrabold">{formatPrice(product.price * item.qty)}</p></div>
                <div className="flex items-center justify-between"><QtyStepper value={item.qty} onChange={(n) => setQty(item.id, n)} /><button onClick={() => removeFromCart(item.id)} className="flex items-center gap-1 text-xs font-semibold uppercase text-ink/50 hover:text-red-600"><Trash2 size={14} />Remove</button></div>
              </div>
            </li>))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3"><Button href="/shop" variant="outline">Continue shopping</Button><Button variant="ghost" onClick={clearCart}>Clear cart</Button></div>
      </div>
      <OrderSummary items={cart} coupon={coupon}><CouponBox /><Button href="/checkout" size="lg" full className="mt-6">Proceed to checkout</Button></OrderSummary>
    </Container>
  );
}
