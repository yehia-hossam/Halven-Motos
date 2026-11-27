"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { lerpHex, formatPrice } from "@/lib/utils";
import { heroSlides } from "@/data/categories";
import { motorcycles } from "@/data/motorcycles";
import { BikeArt } from "@/components/products/art";
import { Button } from "@/components/ui";

const slides = heroSlides.map((s) => ({ ...s, bike: motorcycles.find((m) => m.slug === s.slug)! }));
const N = slides.length;

/**
 * Cinematic carousel driven by ONE float `p` (progress). Slide i sits at offset d = wrap(i - p).
 * Position, scale, blur, opacity, z-order, background and shadow are all pure functions of d,
 * so dragging, autoplay, buttons and keys just tween `p` and call apply() — no React re-renders per frame.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const bikeEls = useRef<(HTMLDivElement | null)[]>([]);
  const shadowEls = useRef<(HTMLDivElement | null)[]>([]);
  const prog = useRef({ p: 0 });
  const paused = useRef(false);
  const lastActive = useRef(0);
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  const apply = useCallback(() => {
    const el = root.current; if (!el) return;
    const p = prog.current.p;
    const spread = Math.min(el.clientWidth * 0.36, 460);
    slides.forEach((_, i) => {
      const node = bikeEls.current[i]; if (!node) return;
      let d = (i - p) % N; if (d < -N / 2) d += N; if (d >= N / 2) d -= N; // wrap to [-N/2, N/2) for infinite looping
      const a = Math.abs(d);
      const scale = a <= 1 ? 1 - 0.42 * a : Math.max(0.3, 0.58 - 0.2 * (a - 1));
      node.style.transform = `translate3d(calc(-50% + ${d * spread}px),${a * -10}px,0) scale(${scale})`;
      node.style.filter = `blur(${Math.min(a, 1) * 7}px)`;
      node.style.opacity = String(Math.max(0, Math.min(1, 2 - a * 1.1)));
      node.style.zIndex = String(10 - Math.round(a * 3));
      const sh = shadowEls.current[i]; // shadow shrinks and fades as the bike recedes
      if (sh) { sh.style.opacity = String(Math.max(0, 0.55 - a * 0.35)); }
    });
    const base = ((Math.floor(p) % N) + N) % N, t = p - Math.floor(p);
    const c = lerpHex(slides[base].paint.hex, slides[(base + 1) % N].paint.hex, t);
    el.style.setProperty("--hero-a", c);
    const idx = ((Math.round(p) % N) + N) % N;
    if (idx !== lastActive.current) { lastActive.current = idx; setActive(idx); }
  }, []);

  const goTo = useCallback((target: number) => {
    gsap.to(prog.current, { p: target, duration: prefersReducedMotion() ? 0 : 1.15, ease: "power3.inOut", overwrite: true, onUpdate: apply });
  }, [apply]);
  const step = useCallback((dir: number) => goTo(Math.round(prog.current.p) + dir), [goTo]);

  // Initial layout + intro timeline
  useEffect(() => {
    apply();
    const progress = prog.current;
    const onResize = () => apply();
    window.addEventListener("resize", onResize);
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (reduced) { setLoading(false); return; }
      const o = { v: 0 };
      gsap.timeline({ onComplete: () => setLoading(false) })
        .to(o, { v: 100, duration: 1.1, ease: "power2.inOut", onUpdate: () => { if (countRef.current) countRef.current.textContent = String(Math.round(o.v)); } })
        .to(loaderRef.current, { yPercent: -100, duration: 0.8, ease: "power4.inOut" })
        .from(".hero-word", { yPercent: 100, duration: 1, stagger: 0.06, ease: "power4.out" }, "-=0.4")
        .from(".hero-bikes", { y: 80, opacity: 0, duration: 1.1, ease: "power3.out" }, "<0.1")
        .from(".hero-ui", { y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }, "-=0.6");
    }, root);
    return () => { window.removeEventListener("resize", onResize); ctx.revert(); gsap.killTweensOf(progress); };
  }, [apply]);

  // Autoplay (paused on hover/drag/hidden tab)
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setInterval(() => { if (!paused.current && !document.hidden) step(1); }, 5500);
    return () => clearInterval(t);
  }, [step]);

  // Keyboard navigation while the hero is on screen
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tag) || window.scrollY > window.innerHeight * 0.6) return;
      if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [step]);

  // Drag / swipe: pointer delta maps to progress, release snaps to nearest slide (with flick momentum)
  const drag = useRef({ x: 0, p: 0, active: false, last: 0, v: 0 });
  const down = (e: React.PointerEvent) => {
    gsap.killTweensOf(prog.current);
    drag.current = { x: e.clientX, p: prog.current.p, active: true, last: e.clientX, v: 0 }; paused.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current; if (!d.active) return;
    const spread = Math.min((root.current?.clientWidth ?? 1000) * 0.36, 460);
    d.v = e.clientX - d.last; d.last = e.clientX;
    prog.current.p = d.p - (e.clientX - d.x) / spread; apply();
  };
  const up = () => {
    const d = drag.current; if (!d.active) return; d.active = false; paused.current = false;
    goTo(Math.round(prog.current.p - d.v * 0.08));
  };

  const cur = slides[active];
  return (
    <section ref={root} aria-label="Featured motorcycles" onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)}
      className="relative h-[100svh] min-h-[680px] w-full select-none overflow-hidden text-white"
      style={{ ["--hero-a" as string]: slides[0].paint.hex, background: "radial-gradient(ellipse 80% 70% at 50% 40%, color-mix(in srgb, var(--hero-a) 85%, white 15%), color-mix(in srgb, var(--hero-a) 45%, black 55%) 75%, #07070a)" }}>
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-70" />

      {/* Giant word sits behind the bikes (lower z-index) */}
      <h1 aria-label="Ride out" className="font-display pointer-events-none absolute inset-x-0 top-[17%] z-[1] flex justify-center gap-[0.15em] text-[clamp(5rem,23vw,24rem)] text-white">
        {["RIDE", "OUT"].map((w) => <span key={w} className="overflow-hidden"><span className="hero-word inline-block">{w}</span></span>)}
      </h1>

      <div className="hero-bikes absolute inset-x-0 top-[26%] z-[2] h-[44%] cursor-grab touch-pan-y active:cursor-grabbing sm:top-[24%] sm:h-[48%]"
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {slides.map((s, i) => (
          <div key={s.slug} ref={(n) => { bikeEls.current[i] = n; }} aria-hidden={i !== active} className="absolute left-1/2 top-0 w-[min(86vw,820px)] will-change-transform">
            <BikeArt color={s.paint.hex} label={`${s.bike.name} in ${s.paint.name}`} />
            <div ref={(n) => { shadowEls.current[i] = n; }} className="absolute inset-x-[8%] -bottom-[2%] -z-10 h-[7%] rounded-[50%] bg-black blur-xl" />
          </div>
        ))}
      </div>

      <div className="hero-ui absolute left-1/2 top-[74%] z-20 flex -translate-x-1/2 items-center gap-3 sm:top-[72%]">
        <button aria-label="Previous motorcycle" onClick={() => step(-1)} className="grid h-12 w-12 place-items-center rounded-full bg-accent text-ink shadow-lg transition hover:scale-110 sm:h-14 sm:w-14"><ArrowLeft /></button>
        <div className="flex gap-2" role="tablist" aria-label="Choose motorcycle">
          {slides.map((s, i) => <button key={s.slug} role="tab" aria-selected={i === active} aria-label={s.paint.name} onClick={() => goTo(Math.round(prog.current.p) + (((i - active + N + N / 2) % N) - N / 2))}
            className={`h-2 rounded-full transition-all ${i === active ? "w-8 bg-accent" : "w-2 bg-white/50"}`} />)}
        </div>
        <button aria-label="Next motorcycle" onClick={() => step(1)} className="grid h-12 w-12 place-items-center rounded-full bg-accent text-ink shadow-lg transition hover:scale-110 sm:h-14 sm:w-14"><ArrowRight /></button>
      </div>

      {/* Bottom specifications panel */}
      <div className="hero-ui absolute inset-x-3 bottom-4 z-20 mx-auto max-w-6xl rounded-3xl border border-white/20 bg-black/35 p-4 backdrop-blur-xl sm:bottom-8 sm:p-6">
        <div key={active} className="fade-swap flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[.25em] text-accent">{cur.paint.name}</p>
            <h2 className="font-display mt-1 text-3xl sm:text-4xl">{cur.bike.name}</h2>
          </div>
          <dl className="grid grid-cols-4 gap-3 text-center sm:gap-8">
            {[["Engine", cur.bike.cc ? `${cur.bike.cc} cc` : "Electric"], ["Power", `${cur.bike.hp} hp`], ["Top speed", `${cur.bike.topSpeed} km/h`], ["0–100", `${cur.bike.acceleration}s`]].map(([k, v]) => (
              <div key={k}><dt className="text-[10px] uppercase tracking-widest text-white/60">{k}</dt><dd className="mt-1 text-sm font-bold sm:text-lg">{v}</dd></div>
            ))}
          </dl>
          <div className="flex items-center justify-between gap-4 lg:justify-end">
            <span className="text-xl font-extrabold">{formatPrice(cur.bike.price)}</span>
            <Button href={`/motorcycles/${cur.bike.slug}`} variant="primary">Explore</Button>
          </div>
        </div>
      </div>

      <Link href="/shop" className="hero-ui absolute right-5 top-28 z-20 hidden text-xs font-bold uppercase tracking-widest text-white/80 underline-offset-4 hover:underline lg:block">All motorcycles →</Link>

      {loading && (
        <div ref={loaderRef} className="absolute inset-0 z-50 grid place-items-center bg-ink">
          <div className="text-center"><p className="font-display text-6xl sm:text-8xl"><span ref={countRef}>0</span><span className="text-accent">%</span></p>
            <p className="mt-3 text-xs uppercase tracking-[.4em] text-white/60">Warming up the engine</p></div>
        </div>
      )}
    </section>
  );
}
