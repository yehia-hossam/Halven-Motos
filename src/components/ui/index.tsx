"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import { ChevronDown, ChevronRight, X, Inbox, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import { dur, gsap } from "@/lib/animations/gsap";

/* ---------- Button ---------- */
const variants = {
  primary: "bg-accent text-ink hover:brightness-95",
  dark: "bg-ink text-white hover:bg-ink/85",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-white",
  light: "bg-white text-ink hover:bg-white/85",
  ghost: "text-ink hover:bg-ink/5",
};
type BtnProps = { variant?: keyof typeof variants; size?: "sm" | "md" | "lg"; href?: string; full?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>;
export function Button({ variant = "primary", size = "md", href, full, className, children, ...rest }: BtnProps) {
  const cls = cn("inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase tracking-wide transition active:scale-[.97] disabled:opacity-50 disabled:pointer-events-none",
    size === "sm" ? "px-4 py-2 text-xs" : size === "lg" ? "px-8 py-4 text-sm" : "px-6 py-3 text-xs", variants[variant], full && "w-full", className);
  return href ? <Link href={href} className={cls}>{children}</Link> : <button className={cls} {...rest}>{children}</button>;
}

/* ---------- Badge ---------- */
export function Badge({ children, tone = "accent" }: { children: ReactNode; tone?: "accent" | "dark" | "light" | "red" }) {
  const t = { accent: "bg-accent text-ink", dark: "bg-ink text-white", light: "bg-white/90 text-ink", red: "bg-red-600 text-white" }[tone];
  return <span className={cn("inline-block rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider", t)}>{children}</span>;
}

/* ---------- Form fields ---------- */
interface FieldProps { label: string; error?: string }
const inputCls = (err?: string) => cn("w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition focus:border-ink", err ? "border-red-500" : "border-ink/15");
export function Field({ label, error, ...p }: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block text-xs font-semibold uppercase tracking-wider text-ink/70">
      {label}
      <input {...p} aria-invalid={!!error} className={cn(inputCls(error), "mt-1.5 font-normal normal-case tracking-normal text-ink")} />
      {error && <span role="alert" className="mt-1 block text-[11px] normal-case tracking-normal text-red-600">{error}</span>}
    </label>
  );
}
export function TextArea({ label, error, ...p }: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="block text-xs font-semibold uppercase tracking-wider text-ink/70">
      {label}
      <textarea {...p} aria-invalid={!!error} className={cn(inputCls(error), "mt-1.5 min-h-32 font-normal normal-case tracking-normal text-ink")} />
      {error && <span role="alert" className="mt-1 block text-[11px] normal-case tracking-normal text-red-600">{error}</span>}
    </label>
  );
}

/* ---------- Dropdown (custom select) ---------- */
export function Dropdown<T extends string>({ value, options, onChange, label }: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  const [open, setOpen] = useState(false); const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h);
  }, []);
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={label} onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-full border border-ink/20 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wide">
        {options.find((o) => o.value === value)?.label}<ChevronDown size={14} />
      </button>
      {open && (
        <ul role="listbox" className="absolute right-0 z-30 mt-2 min-w-48 overflow-hidden rounded-2xl border border-ink/10 bg-white py-1 shadow-xl">
          {options.map((o) => (
            <li key={o.value}><button role="option" aria-selected={o.value === value} onClick={() => { onChange(o.value); setOpen(false); }}
              className={cn("w-full px-4 py-2.5 text-left text-sm hover:bg-ink/5", o.value === value && "font-bold")}>{o.label}</button></li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ---------- Tabs ---------- */
export function Tabs({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div role="tablist" className="no-scrollbar flex gap-1 overflow-x-auto border-b border-ink/10">
        {tabs.map((t, n) => (
          <button key={t.label} role="tab" aria-selected={n === i} onClick={() => setI(n)}
            className={cn("whitespace-nowrap border-b-2 px-4 py-3 text-xs font-bold uppercase tracking-wider", n === i ? "border-ink" : "border-transparent text-ink/50")}>{t.label}</button>
        ))}
      </div>
      <div role="tabpanel" key={i} className="fade-swap pt-6">{tabs[i].content}</div>
    </div>
  );
}

/* ---------- Accordion ---------- */
export function Accordion({ items }: { items: { title: string; body: ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-ink/10 border-y border-ink/10">
      {items.map((it, n) => (
        <div key={it.title}>
          <button aria-expanded={open === n} onClick={() => setOpen(open === n ? null : n)} className="flex w-full items-center justify-between py-4 text-left text-sm font-bold uppercase tracking-wide">
            {it.title}<ChevronDown size={16} className={cn("transition", open === n && "rotate-180")} />
          </button>
          <div className={cn("grid transition-all duration-300", open === n ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]")}>
            <div className="overflow-hidden text-sm leading-relaxed text-ink/70">{it.body}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Breadcrumbs ---------- */
export function Breadcrumbs({ items, dark }: { items: { label: string; href?: string }[]; dark?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex flex-wrap items-center gap-1 text-xs uppercase tracking-wider", dark ? "text-white/60" : "text-ink/50")}>
      {items.map((it, n) => (
        <span key={it.label} className="flex items-center gap-1">
          {it.href ? <Link href={it.href} className="hover:underline">{it.label}</Link> : <span className={dark ? "text-white" : "text-ink"} aria-current="page">{it.label}</span>}
          {n < items.length - 1 && <ChevronRight size={12} />}
        </span>
      ))}
    </nav>
  );
}

/* ---------- Overlay (modal / drawer) with GSAP enter/exit ---------- */
export function Overlay({ open, onClose, side = "center", children, className, label }: {
  open: boolean; onClose: () => void; side?: "center" | "right" | "left" | "top"; children: ReactNode; className?: string; label: string;
}) {
  const [mounted, setMounted] = useState(false);
  const panel = useRef<HTMLDivElement>(null); const back = useRef<HTMLDivElement>(null);
  useEffect(() => { if (open) setMounted(true); }, [open]);
  useEffect(() => {
    if (!mounted || !panel.current) return;
    const from = side === "right" ? { xPercent: 100 } : side === "left" ? { xPercent: -100 } : side === "top" ? { yPercent: -100 } : { y: 30, scale: 0.96, opacity: 0 };
    const to = { xPercent: 0, yPercent: 0, y: 0, scale: 1, opacity: 1 };
    if (open) {
      gsap.fromTo(back.current, { opacity: 0 }, { opacity: 1, duration: dur(0.3) });
      gsap.fromTo(panel.current, from, { ...to, duration: dur(0.55), ease: "power3.out" });
    } else {
      gsap.to(back.current, { opacity: 0, duration: dur(0.3) });
      gsap.to(panel.current, { ...from, duration: dur(0.35), ease: "power2.in", onComplete: () => setMounted(false) });
    }
  }, [open, mounted, side]);
  useEffect(() => {
    if (!mounted) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [mounted, onClose]);
  if (!mounted) return null;
  const pos = { center: "items-center justify-center p-4", right: "justify-end", left: "justify-start", top: "items-start" }[side];
  return (
    <div className={cn("fixed inset-0 z-[80] flex", pos)} role="dialog" aria-modal="true" aria-label={label}>
      <div ref={back} onClick={onClose} className="absolute inset-0 bg-ink/60 backdrop-blur-sm" />
      <div ref={panel} className={cn("relative max-h-full overflow-y-auto bg-bone shadow-2xl", className)}>{children}</div>
    </div>
  );
}
export function CloseButton({ onClick }: { onClick: () => void }) {
  return <button onClick={onClick} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full bg-ink/5 hover:bg-ink hover:text-white"><X size={18} /></button>;
}

/* ---------- States ---------- */
export function EmptyState({ title, text, action }: { title: string; text: string; action?: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-20 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-full bg-ink/5"><Inbox /></div>
      <h2 className="mt-6 text-2xl font-extrabold uppercase">{title}</h2><p className="mt-2 text-sm text-ink/60">{text}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
export function ErrorState({ title = "Something went wrong", text, retry }: { title?: string; text: string; retry?: () => void }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center py-20 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-full bg-red-100 text-red-600"><AlertTriangle /></div>
      <h2 className="mt-6 text-2xl font-extrabold uppercase">{title}</h2><p className="mt-2 text-sm text-ink/60">{text}</p>
      {retry && <Button className="mt-6" onClick={retry}>Try again</Button>}
    </div>
  );
}
export const Skeleton = ({ className }: { className?: string }) => <div className={cn("skeleton rounded-xl", className)} />;
export const ProductSkeleton = () => (<div><Skeleton className="aspect-[4/3]" /><Skeleton className="mt-4 h-4 w-2/3" /><Skeleton className="mt-2 h-4 w-1/3" /></div>);

/* ---------- Layout helpers ---------- */
export const Container = ({ children, className }: { children: ReactNode; className?: string }) => <div className={cn("mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
export function PageHeader({ title, intro, crumbs, kicker }: { title: string; intro?: string; crumbs: { label: string; href?: string }[]; kicker?: string }) {
  return (
    <header className="relative overflow-hidden bg-ink pb-16 pt-36 text-white grain sm:pb-20 sm:pt-44">
      <div className="dot-grid absolute inset-0 opacity-40" />
      <Container className="relative">
        <Breadcrumbs dark items={crumbs} />
        {kicker && <p className="mt-8 text-xs font-bold uppercase tracking-[.3em] text-accent">{kicker}</p>}
        <h1 className="font-display mt-4 text-[clamp(3rem,10vw,9rem)]">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-base text-white/70 sm:text-lg">{intro}</p>}
      </Container>
    </header>
  );
}
