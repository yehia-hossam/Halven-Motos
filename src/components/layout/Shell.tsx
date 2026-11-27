"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp, GitCompareArrows, Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { site } from "@/config/site";
import { useStore } from "@/store";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/animations/gsap";
import { cn } from "@/lib/utils";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { QuickView } from "@/components/products/QuickView";
import { SearchOverlay } from "./SearchOverlay";
import { Footer } from "./Footer";
import { Overlay, CloseButton } from "@/components/ui";

function Logo({ light }: { light?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className="flex items-center gap-2">
      <svg viewBox="0 0 32 32" className="h-7 w-7"><path d="M3 4h5v10h16V4h5v24h-5V19H8v9H3z" fill="var(--c-accent)" /></svg>
      <span className={cn("font-display text-xl", light ? "text-white" : "")}>{site.shortName}</span>
    </Link>
  );
}

function Badge({ n }: { n: number }) {
  return n > 0 ? <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[9px] font-bold text-ink">{n}</span> : null;
}

function Navbar() {
  const { cart, wishlist, compare, setUI } = useStore(); const path = usePathname();
  const iconBtn = "relative grid h-10 w-10 place-items-center rounded-full hover:bg-white/15";
  return (
    <header className="fixed inset-x-0 top-[var(--ann,0px)] z-50 px-3 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between rounded-full border border-white/15 bg-ink/80 px-4 py-2 text-white shadow-xl backdrop-blur-xl sm:px-6">
        <Logo light />
        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {site.nav.map((n) => <Link key={n.href} href={n.href} className={cn("text-xs font-semibold uppercase tracking-widest text-white/70 transition hover:text-white", path.startsWith(n.href) && "text-accent")}>{n.label}</Link>)}
        </nav>
        <div className="flex items-center">
          <button aria-label="Search" onClick={() => setUI({ searchOpen: true })} className={iconBtn}><Search size={18} /></button>
          <Link aria-label="Compare" href="/compare" className={cn(iconBtn, "hidden sm:grid")}><GitCompareArrows size={18} /><Badge n={compare.length} /></Link>
          <Link aria-label="Wishlist" href="/wishlist" className={iconBtn}><Heart size={18} /><Badge n={wishlist.length} /></Link>
          <Link aria-label="Account" href="/account" className={cn(iconBtn, "hidden sm:grid")}><User size={18} /></Link>
          <button aria-label="Open cart" onClick={() => setUI({ cartOpen: true })} className={iconBtn}><ShoppingBag size={18} /><Badge n={cart.reduce((s, c) => s + c.qty, 0)} /></button>
          <button aria-label="Open menu" onClick={() => setUI({ navOpen: true })} className={cn(iconBtn, "lg:hidden")}><Menu size={20} /></button>
        </div>
      </div>
    </header>
  );
}

function MobileNav() {
  const { navOpen, setUI } = useStore(); const path = usePathname(); const close = () => setUI({ navOpen: false });
  useEffect(() => { setUI({ navOpen: false }); }, [path, setUI]);
  return (
    <Overlay open={navOpen} onClose={close} side="right" label="Menu" className="flex h-full w-full flex-col bg-ink text-white">
      <div className="flex items-center justify-between p-5"><Logo light /><CloseButton onClick={close} /></div>
      <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-1 px-6">
        {[{ label: "Home", href: "/" }, ...site.nav, { label: "Account", href: "/account" }, { label: "Wishlist", href: "/wishlist" }].map((n, i) => (
          <Link key={n.href} href={n.href} onClick={close} style={{ animationDelay: `${i * 50}ms` }} className="fade-swap font-display border-b border-white/10 py-3 text-4xl hover:text-accent sm:text-5xl">{n.label}</Link>
        ))}
      </nav>
      <p className="p-6 text-xs text-white/50">{site.contact.email} · {site.contact.phone}</p>
    </Overlay>
  );
}

function Announcement() {
  const [open, setOpen] = useState(true);
  useEffect(() => { document.documentElement.style.setProperty("--ann", open && site.announcement.enabled ? "36px" : "0px"); }, [open]);
  if (!site.announcement.enabled || !open) return null;
  return (
    <div className="fixed inset-x-0 top-0 z-[60] flex h-9 items-center justify-center bg-accent px-10 text-center text-[11px] font-bold uppercase tracking-wider text-ink">
      <Link href={site.announcement.href} className="truncate hover:underline">{site.announcement.text}</Link>
      <button aria-label="Dismiss announcement" onClick={() => setOpen(false)} className="absolute right-3"><X size={14} /></button>
    </div>
  );
}

function Toasts() {
  const toasts = useStore((s) => s.toasts);
  return (
    <div aria-live="polite" className="pointer-events-none fixed bottom-5 left-1/2 z-[95] flex -translate-x-1/2 flex-col items-center gap-2">
      {toasts.map((t) => <div key={t.id} className="fade-swap rounded-full bg-ink px-5 py-3 text-xs font-semibold text-white shadow-2xl">{t.msg}</div>)}
    </div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 800); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })}
      className={cn("fixed bottom-5 right-5 z-[60] grid h-12 w-12 place-items-center rounded-full bg-accent text-ink shadow-xl transition duration-500", show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0")}><ArrowUp /></button>
  );
}

/** Desktop-only follower ring; skipped on touch devices and for reduced motion. */
function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches || prefersReducedMotion() || !ring.current) return;
    const el = ring.current; const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" }); const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });
    const move = (e: MouseEvent) => { el.style.opacity = "1"; x(e.clientX - 14); y(e.clientY - 14); };
    const over = (e: MouseEvent) => el.classList.toggle("scale-[2.2]", !!(e.target as HTMLElement).closest("a,button"));
    window.addEventListener("mousemove", move); window.addEventListener("mouseover", over);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); };
  }, []);
  return <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[99] hidden h-7 w-7 rounded-full border border-accent opacity-0 mix-blend-difference transition-transform duration-200 [@media(hover:hover)_and_(pointer:fine)]:block" />;
}

/** Client wrapper: rehydrates the persisted store after mount, mounts global overlays, refreshes ScrollTrigger on navigation. */
export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname();
  useEffect(() => { void useStore.persist.rehydrate(); }, []);
  useEffect(() => { window.scrollTo(0, 0); const t = setTimeout(() => ScrollTrigger.refresh(), 300); return () => clearTimeout(t); }, [path]);
  return (
    <>
      <Announcement /><Navbar /><MobileNav /><CartDrawer /><SearchOverlay /><QuickView /><Toasts /><BackToTop /><CustomCursor />
      <main id="main" className="page-enter" key={path}>{children}</main>
      <Footer />
    </>
  );
}
