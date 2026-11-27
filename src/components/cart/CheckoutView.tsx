"use client";
import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, CreditCard, Landmark, Truck } from "lucide-react";
import { Button, Container, EmptyState, Field } from "@/components/ui";
import { CouponBox, OrderSummary } from "./CartView";
import { createOrder, resolveLines } from "@/services/cart.service";
import { useStore } from "@/store";
import { digits, email, minLen, phone, required, validate } from "@/lib/validation";
import { cn, formatPrice } from "@/lib/utils";

const empty = { name: "", email: "", phone: "", address: "", city: "", country: "", zip: "", card: "", expiry: "", cvc: "" };
type Form = typeof empty;
const payments = [{ id: "card", label: "Credit card", icon: CreditCard }, { id: "transfer", label: "Bank transfer", icon: Landmark }, { id: "cod", label: "Pay on delivery", icon: Truck }];

export function CheckoutView() {
  const { cart, coupon, clearCart, toast } = useStore();
  const [f, setF] = useState<Form>(empty); const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [pay, setPay] = useState("card"); const [busy, setBusy] = useState(false); const [done, setDone] = useState<{ id: string; total: number; email: string } | null>(null);
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  const field = (k: keyof Form, label: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => <Field label={label} value={f[k]} onChange={set(k)} error={errors[k]} {...extra} />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(f, {
      name: [required, minLen(3)], email: [required, email], phone: [required, phone], address: [required], city: [required], country: [required], zip: [required],
      ...(pay === "card" ? { card: [digits(16, "Card number")], expiry: [(v: string) => (/^(0[1-9]|1[0-2])\/\d{2}$/.test(v) ? null : "Use MM/YY")], cvc: [digits(3, "CVC")] } : {}),
    });
    setErrors(errs); if (Object.keys(errs).length) return toast("Please fix the highlighted fields");
    setBusy(true);
    // Payment hook: create the order server-side, then confirm the payment intent with your provider (Stripe, Adyen…).
    const order = await createOrder({ customer: f, items: cart, coupon, payment: pay });
    clearCart(); setDone(order); setBusy(false); window.scrollTo({ top: 0 });
  };

  if (done) return (
    <Container className="py-12"><div className="mx-auto max-w-xl rounded-3xl bg-white p-10 text-center">
      <CheckCircle2 className="mx-auto text-green-600" size={64} /><h2 className="font-display mt-6 text-5xl">Order confirmed</h2>
      <p className="mt-4 text-ink/70">Thank you! Your order <b>{done.id}</b> totalling <b>{formatPrice(done.total)}</b> is confirmed. A receipt is on its way to {done.email}.</p>
      <div className="mt-8 flex justify-center gap-3"><Button href="/account/orders">View orders</Button><Button href="/shop" variant="outline">Keep browsing</Button></div></div></Container>
  );
  if (!resolveLines(cart).length) return <Container><EmptyState title="Nothing to check out" text="Add something to your cart first." action={<Button href="/shop">Shop motorcycles</Button>} /></Container>;

  return (
    <Container className="pb-24">
      <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-[1fr_420px]">
        <div className="space-y-10">
          <section><h2 className="text-xl font-extrabold uppercase">1 · Customer information</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">{field("name", "Full name", { autoComplete: "name" })}{field("email", "Email", { type: "email", autoComplete: "email" })}<div className="sm:col-span-2">{field("phone", "Phone", { type: "tel", autoComplete: "tel" })}</div></div></section>
          <section><h2 className="text-xl font-extrabold uppercase">2 · Shipping details</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2"><div className="sm:col-span-2">{field("address", "Address", { autoComplete: "street-address" })}</div>{field("city", "City")}{field("zip", "Postal code")}<div className="sm:col-span-2">{field("country", "Country")}</div></div></section>
          <section><h2 className="text-xl font-extrabold uppercase">3 · Payment</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Payment method">{payments.map((p) => <button type="button" key={p.id} role="radio" aria-checked={pay === p.id} onClick={() => setPay(p.id)} className={cn("flex items-center gap-3 rounded-2xl border p-4 text-sm font-bold", pay === p.id ? "border-ink bg-white" : "border-ink/15")}><p.icon size={18} />{p.label}</button>)}</div>
            {pay === "card" && <div className="mt-4 grid gap-4 sm:grid-cols-2"><div className="sm:col-span-2">{field("card", "Card number", { inputMode: "numeric", placeholder: "4242 4242 4242 4242" })}</div>{field("expiry", "Expiry", { placeholder: "MM/YY" })}{field("cvc", "CVC", { inputMode: "numeric" })}
              <p className="text-xs text-ink/50 sm:col-span-2">Demo only: no payment is processed and card data is never stored.</p></div>}</section>
        </div>
        <OrderSummary items={cart} coupon={coupon}>
          <ul className="mt-6 space-y-2 border-t border-ink/10 pt-6 text-sm">{resolveLines(cart).map(({ item, product }) => <li key={item.id} className="flex justify-between gap-3"><span className="truncate">{item.qty} × {product.name}</span><span>{formatPrice(product.price * item.qty)}</span></li>)}</ul>
          <CouponBox /><Button type="submit" size="lg" full disabled={busy} className="mt-6">{busy ? "Processing…" : "Place order"}</Button>
          <Link href="/cart" className="mt-4 block text-center text-xs underline">Back to cart</Link>
        </OrderSummary>
      </form>
    </Container>
  );
}
