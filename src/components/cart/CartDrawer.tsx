"use client";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button, CloseButton, EmptyState, Overlay } from "@/components/ui";
import { ProductImage } from "@/components/products/art";
import { calcTotals, resolveLines } from "@/services/cart.service";
import { useStore } from "@/store";
import { formatPrice } from "@/lib/utils";

export function QtyStepper({ value, onChange, max = 10 }: { value: number; onChange: (n: number) => void; max?: number }) {
  return (
    <div className="inline-flex items-center rounded-full border border-ink/20">
      <button aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)} className="grid h-9 w-9 place-items-center disabled:opacity-30"><Minus size={14} /></button>
      <span className="w-6 text-center text-sm font-bold" aria-live="polite">{value}</span>
      <button aria-label="Increase quantity" disabled={value >= max} onClick={() => onChange(value + 1)} className="grid h-9 w-9 place-items-center disabled:opacity-30"><Plus size={14} /></button>
    </div>
  );
}

export function CartDrawer() {
  const { cart, coupon, cartOpen, setUI, setQty, removeFromCart } = useStore();
  const lines = resolveLines(cart); const t = calcTotals(cart, coupon); const close = () => setUI({ cartOpen: false });
  return (
    <Overlay open={cartOpen} onClose={close} side="right" label="Shopping cart" className="flex h-full w-full max-w-md flex-col">
      <div className="flex items-center justify-between border-b border-ink/10 p-5"><h2 className="text-xl font-extrabold uppercase">Your cart ({cart.reduce((s, c) => s + c.qty, 0)})</h2><CloseButton onClick={close} /></div>
      {lines.length === 0 ? <EmptyState title="Cart is empty" text="Add a motorcycle or some gear to get rolling." action={<Button href="/shop" onClick={close}>Browse motorcycles</Button>} /> : (
        <>
          <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-5">
            {lines.map(({ item, product }) => (
              <li key={item.id} className="flex gap-4 py-5">
                <ProductImage product={product} colorIndex={Math.max(0, product.colors.findIndex((c) => c.name === item.color))} className="h-24 w-28 shrink-0 rounded-2xl" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-extrabold uppercase">{product.name}</p>
                  <p className="text-xs text-ink/60">{item.color}{item.size && ` · ${item.size}`}</p>
                  <div className="mt-3 flex items-center justify-between"><QtyStepper value={item.qty} onChange={(n) => setQty(item.id, n)} /><span className="font-bold">{formatPrice(product.price * item.qty)}</span></div>
                </div>
                <button aria-label={`Remove ${product.name}`} onClick={() => removeFromCart(item.id)} className="self-start text-ink/40 hover:text-red-600"><Trash2 size={16} /></button>
              </li>
            ))}
          </ul>
          <div className="space-y-2 border-t border-ink/10 p-5 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(t.subtotal)}</span></div>
            {t.discount > 0 && <div className="flex justify-between text-green-700"><span>Coupon {coupon}</span><span>-{formatPrice(t.discount)}</span></div>}
            <div className="flex justify-between"><span>Shipping</span><span>{t.shipping ? formatPrice(t.shipping) : "Free"}</span></div>
            <div className="flex justify-between pt-2 text-lg font-extrabold"><span>Total</span><span>{formatPrice(t.total)}</span></div>
            <div className="grid gap-2 pt-3"><Button href="/checkout" full size="lg" onClick={close}>Checkout</Button><Button href="/cart" variant="outline" full onClick={close}>View cart</Button></div>
          </div>
        </>
      )}
    </Overlay>
  );
}
export { Link };
