"use client";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button, Container } from "@/components/ui";
import { Counter, Parallax, Reveal, TextReveal } from "@/components/animations";
import { BikeArt } from "@/components/products/art";
import { ProductCard } from "@/components/products/ProductCard";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { categories } from "@/data/categories";
import { motorcycles } from "@/data/motorcycles";
import { accessories } from "@/data/accessories";
import { journalArticles } from "@/data/journal";
import { performanceStats } from "@/data/home";
import { formatDate } from "@/lib/utils";

const Kicker = ({ children, light }: { children: string; light?: boolean }) => <p className={`text-xs font-bold uppercase tracking-[.3em] ${light ? "text-accent" : "text-steel"}`}>{children}</p>;

export function FeaturedBikes() {
  return (
    <section className="py-24 sm:py-32"><Container>
      <div className="flex flex-wrap items-end justify-between gap-6"><div><Kicker>Featured motorcycles</Kicker><TextReveal text="Built to be ridden" className="font-display mt-3 text-[clamp(2.6rem,7vw,6rem)]" /></div>
        <Button href="/shop" variant="outline">View all <ArrowRight size={14} /></Button></div>
      <Reveal stagger={0.1} className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{motorcycles.slice(0, 6).map((m) => <ProductCard key={m.slug} product={m} />)}</Reveal>
    </Container></section>
  );
}

export function Categories() {
  return (
    <section className="bg-white py-24 sm:py-32"><Container>
      <Kicker>Explore categories</Kicker><TextReveal text="Find your kind of fast" className="font-display mt-3 text-[clamp(2.6rem,7vw,6rem)]" />
      <Reveal stagger={0.08} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <Link key={c.slug} href={`/shop?category=${c.slug}`} className="group relative block aspect-[4/3] overflow-hidden rounded-3xl text-white" style={{ background: `linear-gradient(135deg, ${c.color}, #0b0b10 85%)` }}>
            <div className="dot-grid absolute inset-0 opacity-50" />
            <div className="absolute inset-x-[8%] bottom-[8%] top-[22%] transition duration-700 group-hover:-translate-y-2 group-hover:scale-110"><BikeArt color={c.color} label={c.name} /></div>
            <div className="absolute inset-x-6 top-6 flex items-start justify-between"><div><h3 className="font-display text-3xl">{c.name}</h3><p className="mt-1 text-xs uppercase tracking-widest text-white/70">{c.blurb}</p></div>
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition group-hover:rotate-45 group-hover:bg-accent"><ArrowUpRight size={18} /></span></div>
          </Link>
        ))}
      </Reveal>
    </Container></section>
  );
}

export function BrandExperience() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 text-white grain sm:py-44">
      <div className="dot-grid absolute inset-0 opacity-30" />
      <Parallax speed={12} className="absolute inset-x-[-10%] top-[18%] opacity-40"><BikeArt color="#c2185b" label="Halven motorcycle silhouette" /></Parallax>
      <Container className="relative">
        <Kicker light>The Halven experience</Kicker>
        <TextReveal text="Engineered obsession. Ridden without compromise." className="font-display mt-6 max-w-6xl text-[clamp(2.8rem,9vw,9rem)]" />
        <Reveal stagger={0.15} className="mt-16 grid gap-10 text-white/75 md:grid-cols-3">
          {[["Hand built", "Every frame is welded, tested and signed by the technician who built it."], ["Track proven", "Racing-derived electronics and chassis tuning filter down to every model."], ["Road ready", "Comfort, range and reliability tuned for the 99% of riding that happens off the circuit."]].map(([t, p]) => (
            <div key={t} className="border-t border-white/20 pt-5"><h3 className="text-xl font-extrabold uppercase text-white">{t}</h3><p className="mt-3 text-sm leading-relaxed">{p}</p></div>))}
        </Reveal>
        <Button href="/about" variant="primary" size="lg" className="mt-14">Our story</Button>
      </Container>
    </section>
  );
}

export function Performance() {
  return (
    <section className="py-24 sm:py-32"><Container>
      <Kicker>Performance</Kicker><TextReveal text="Numbers that matter" className="font-display mt-3 text-[clamp(2.6rem,7vw,6rem)]" />
      <Reveal stagger={0.1} className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-5">
        {performanceStats.map((s) => (
          <div key={s.label} className="bg-bone p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-steel">{s.label}</p>
            <p className="font-display mt-6 text-5xl"><Counter to={s.value} suffix={s.suffix} decimals={s.decimals} /></p>
            <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-ink/10"><div className="h-full rounded-full bg-accent" style={{ width: `${s.label.startsWith("0") ? 88 : (s.value / s.max) * 100}%` }} /></div>
          </div>))}
      </Reveal>
    </Container></section>
  );
}

export function FeaturedGear() {
  return (
    <section className="bg-white py-24 sm:py-32"><Container>
      <div className="flex flex-wrap items-end justify-between gap-6"><div><Kicker>Featured accessories</Kicker><TextReveal text="Gear up" className="font-display mt-3 text-[clamp(2.6rem,7vw,6rem)]" /></div><Button href="/accessories" variant="outline">Shop accessories <ArrowRight size={14} /></Button></div>
      <Reveal stagger={0.08} className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{[accessories[0], accessories[2], accessories[4], accessories[6]].map((a) => <ProductCard key={a.slug} product={a} />)}</Reveal>
    </Container></section>
  );
}

export function Promo() {
  return (
    <section className="py-12"><Container>
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#1e40af] via-[#2a2f8f] to-[#0b0b10] p-8 text-white sm:p-16 grain">
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <div><Kicker light>Limited offer · Ends 31 December</Kicker><h2 className="font-display mt-4 text-[clamp(2.8rem,7vw,6.5rem)]">Winter ride-out sale</h2>
            <p className="mt-5 max-w-md text-white/75">Save up to $2,000 on the Apex RR 1000 and Nomad GT 1250, with free delivery and a free Carbon Pro helmet fitting.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Button href="/motorcycles/apex-rr-1000" size="lg">Shop the Apex</Button><Button href="/shop" variant="light" size="lg">All offers</Button></div></div>
          <div className="-mx-4 sm:mx-0"><BikeArt color="#f5c400" label="Apex RR 1000 promotional image" /></div>
        </div>
      </div></Container></section>
  );
}

export function JournalPreview() {
  return (
    <section className="py-24 sm:py-32"><Container>
      <div className="flex flex-wrap items-end justify-between gap-6"><div><Kicker>Journal</Kicker><TextReveal text="Stories from the road" className="font-display mt-3 text-[clamp(2.6rem,7vw,6rem)]" /></div><Button href="/journal" variant="outline">All articles <ArrowRight size={14} /></Button></div>
      <Reveal stagger={0.1} className="mt-14 grid gap-8 md:grid-cols-3">
        {journalArticles.slice(0, 3).map((a) => <ArticleCard key={a.slug} article={a} />)}
      </Reveal>
    </Container></section>
  );
}

export function ArticleCard({ article: a }: { article: (typeof journalArticles)[number] }) {
  return (
    <Link href={`/journal/${a.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl" style={{ background: `linear-gradient(135deg, ${a.accent}, #0b0b10)` }}>
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="absolute inset-x-[10%] bottom-[8%] top-[25%] transition duration-700 group-hover:scale-110"><BikeArt color={a.accent} label={a.title} /></div>
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider">{a.category}</span>
      </div>
      <p className="mt-5 text-xs uppercase tracking-widest text-ink/50">{formatDate(a.date)} · {a.readingMinutes} min read</p>
      <h3 className="mt-2 text-xl font-extrabold leading-tight group-hover:underline">{a.title}</h3>
      <p className="mt-2 line-clamp-2 text-sm text-ink/60">{a.excerpt}</p>
    </Link>
  );
}

export function Newsletter() {
  return (
    <section className="pb-24"><Container>
      <div className="rounded-[2rem] bg-accent p-8 text-ink sm:p-16"><div className="grid items-center gap-8 lg:grid-cols-2">
        <div><h2 className="font-display text-[clamp(2.6rem,6vw,5.5rem)]">Join the ride</h2><p className="mt-4 max-w-md text-ink/75">New models, rally invitations and member-only offers. One email a month, never spam.</p></div>
        <NewsletterForm />
      </div></div></Container></section>
  );
}
