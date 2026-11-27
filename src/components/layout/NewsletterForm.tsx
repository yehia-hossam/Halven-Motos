"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { email as emailRule } from "@/lib/validation";
import { useStore } from "@/store";
import { cn } from "@/lib/utils";

/** Frontend-only subscribe form. POST the address to your ESP (Mailchimp, Klaviyo…) in onSubmit. */
export function NewsletterForm({ dark }: { dark?: boolean }) {
  const [v, setV] = useState(""); const [err, setErr] = useState(""); const toast = useStore((s) => s.toast);
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); const m = emailRule(v);
    if (m) return setErr(m);
    setErr(""); setV(""); toast("You're on the list. Welcome to the ride!");
  };
  return (
    <form onSubmit={submit} noValidate>
      <div className={cn("flex items-center rounded-full border p-1.5", dark ? "border-white/25" : "border-ink/25 bg-white")}>
        <input value={v} onChange={(e) => setV(e.target.value)} type="email" aria-label="Email address" placeholder="Your email address" className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:opacity-50" />
        <button aria-label="Subscribe" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-ink"><ArrowRight size={18} /></button>
      </div>
      {err && <p role="alert" className="mt-2 pl-4 text-xs text-red-500">{err}</p>}
    </form>
  );
}
