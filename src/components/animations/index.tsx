"use client";
import { useEffect, useRef, type ReactNode, type ElementType } from "react";
import { gsap, prefersReducedMotion } from "@/lib/animations/gsap";
import { cn } from "@/lib/utils";

/** Scroll-triggered fade/rise. With `stagger`, animates direct children one after another. */
export function Reveal({ children, className, stagger = 0, y = 40, delay = 0 }: { children: ReactNode; className?: string; stagger?: number; y?: number; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return;
    const ctx = gsap.context(() => {
      const targets = stagger ? Array.from(ref.current!.children) : ref.current;
      gsap.from(targets, { y, opacity: 0, duration: 0.9, delay, ease: "power3.out", stagger, scrollTrigger: { trigger: ref.current, start: "top 88%", once: true } });
    }, ref);
    return () => ctx.revert(); // kills tweens + ScrollTriggers created in this context
  }, [stagger, y, delay]);
  return <div ref={ref} className={className}>{children}</div>;
}

/** Masked word-by-word headline reveal. */
export function TextReveal({ text, as: Tag = "h2", className }: { text: string; as?: ElementType; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".word-in", { yPercent: 110, duration: 1, ease: "power4.out", stagger: 0.07, scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom"><span className="word-in inline-block">{w}&nbsp;</span></span>
      ))}
    </Tag>
  );
}

/** Animated number counter, started when scrolled into view. */
export function Counter({ to, suffix = "", decimals = 0, className }: { to: number; suffix?: string; decimals?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const write = (v: number) => { el.textContent = `${v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`; };
    if (prefersReducedMotion()) { write(to); return; }
    const o = { v: 0 }; write(0);
    const ctx = gsap.context(() => {
      gsap.to(o, { v: to, duration: 2, ease: "power2.out", onUpdate: () => write(o.v), scrollTrigger: { trigger: el, start: "top 90%", once: true } });
    });
    return () => ctx.revert();
  }, [to, suffix, decimals]);
  return <span ref={ref} className={className}>{to}{suffix}</span>;
}

/** Scroll-scrubbed vertical parallax. Positive speed moves slower than scroll. */
export function Parallax({ children, speed = 15, className }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prefersReducedMotion() || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current, { yPercent: -speed }, { yPercent: speed, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    }, ref);
    return () => ctx.revert();
  }, [speed]);
  return <div ref={ref} className={cn("will-change-transform", className)}>{children}</div>;
}

/** Thin top progress bar for long-form pages. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const f = () => { const h = document.documentElement; if (ref.current) ref.current.style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)})`; };
    window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f);
  }, []);
  return <div ref={ref} className="fixed inset-x-0 top-0 z-[70] h-1 origin-left scale-x-0 bg-accent" />;
}
