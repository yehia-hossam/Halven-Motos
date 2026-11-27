"use client";
// UI ONLY. No authentication happens here. To add real auth, replace the `onSubmit` handlers with
// calls to your provider (NextAuth/Auth.js, Clerk, Supabase…) and guard /account/* with middleware.
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button, Container, Field, Badge } from "@/components/ui";
import { demoOrders } from "@/data/account";
import { email, minLen, phone, required, validate } from "@/lib/validation";
import { useStore } from "@/store";
import { cn, formatDate, formatPrice } from "@/lib/utils";

const links = [["Overview", "/account"], ["Orders", "/account/orders"], ["Profile", "/account/profile"]];
export function AccountShell({ title, children }: { title: string; children: ReactNode }) {
  const path = usePathname();
  return (
    <Container className="grid gap-10 py-16 lg:grid-cols-[240px_1fr]">
      <nav aria-label="Account" className="flex gap-2 lg:flex-col">{links.map(([l, h]) => <Link key={h} href={h} className={cn("rounded-full px-5 py-3 text-xs font-bold uppercase tracking-wider", path === h ? "bg-ink text-white" : "bg-white hover:bg-ink/5")}>{l}</Link>)}
        <Link href="/account/login" className="rounded-full px-5 py-3 text-xs font-bold uppercase tracking-wider text-ink/50 hover:text-ink">Sign out</Link></nav>
      <div><h2 className="font-display text-4xl">{title}</h2><div className="mt-8">{children}</div></div>
    </Container>
  );
}

export function AccountOverview() {
  const { wishlist, cart } = useStore();
  return (
    <AccountShell title="Welcome back, Rider">
      <div className="grid gap-4 sm:grid-cols-3">{[["Orders", demoOrders.length], ["Saved items", wishlist.length], ["In cart", cart.length]].map(([k, v]) => <div key={k} className="rounded-3xl bg-white p-6"><p className="text-xs font-bold uppercase tracking-widest text-steel">{k}</p><p className="font-display mt-4 text-5xl">{v}</p></div>)}</div>
      <p className="mt-8 text-sm text-ink/60">This is a demo account. Connect your authentication provider to show real customer data.</p>
    </AccountShell>
  );
}

export function OrdersView() {
  const tone = { Delivered: "dark", Shipped: "accent", Processing: "light" } as const;
  return (
    <AccountShell title="Your orders">
      <ul className="space-y-4">{demoOrders.map((o) => (
        <li key={o.id} className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-white p-6">
          <div><p className="font-extrabold">{o.id}</p><p className="text-xs text-ink/50">{formatDate(o.date)}</p><p className="mt-2 text-sm text-ink/70">{o.items.join(", ")}</p></div>
          <div className="text-right"><Badge tone={tone[o.status]}>{o.status}</Badge><p className="mt-2 text-lg font-extrabold">{formatPrice(o.total)}</p></div></li>))}</ul>
    </AccountShell>
  );
}

export function ProfileView() {
  const toast = useStore((s) => s.toast);
  const [f, setF] = useState({ name: "Alex Rider", email: "alex@example.com", phone: "+1 555 010 4455", address: "12 Apex Street, Milan" }); const [errors, setErrors] = useState<Partial<typeof f>>({});
  const bind = (k: keyof typeof f, label: string) => <Field label={label} value={f[k]} error={errors[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />;
  const save = (e: React.FormEvent) => { e.preventDefault(); const er = validate(f, { name: [required], email: [required, email], phone: [phone], address: [required] }); setErrors(er); if (!Object.keys(er).length) toast("Profile updated (demo)"); };
  return (<AccountShell title="Profile"><form onSubmit={save} noValidate className="grid max-w-2xl gap-4 sm:grid-cols-2">{bind("name", "Full name")}{bind("email", "Email")}{bind("phone", "Phone")}{bind("address", "Address")}<div className="sm:col-span-2"><Button type="submit">Save changes</Button></div></form></AccountShell>);
}

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter(); const toast = useStore((s) => s.toast); const reg = mode === "register";
  const [f, setF] = useState({ name: "", email: "", password: "" }); const [errors, setErrors] = useState<Partial<typeof f>>({});
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er = validate(f, { ...(reg ? { name: [required] } : {}), email: [required, email], password: [required, minLen(8)] }); setErrors(er);
    if (Object.keys(er).length) return;
    toast(reg ? "Account created (demo)" : "Signed in (demo)"); router.push("/account");
  };
  return (
    <Container className="py-20"><div className="mx-auto max-w-md rounded-3xl bg-white p-8 sm:p-10">
      <h2 className="font-display text-5xl">{reg ? "Join us" : "Sign in"}</h2>
      <form onSubmit={submit} noValidate className="mt-8 space-y-4">
        {reg && <Field label="Full name" value={f.name} error={errors.name} onChange={(e) => setF({ ...f, name: e.target.value })} />}
        <Field label="Email" type="email" value={f.email} error={errors.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <Field label="Password" type="password" value={f.password} error={errors.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
        <Button type="submit" full size="lg">{reg ? "Create account" : "Sign in"}</Button></form>
      <p className="mt-6 text-center text-sm text-ink/60">{reg ? "Already registered?" : "New here?"} <Link className="font-bold underline" href={reg ? "/account/login" : "/account/register"}>{reg ? "Sign in" : "Create an account"}</Link></p>
    </div></Container>
  );
}
