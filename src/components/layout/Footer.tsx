"use client";
import Link from "next/link";
import { useState } from "react";
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter, Youtube } from "lucide-react";
import { site } from "@/config/site";
import { Container } from "@/components/ui";
import { NewsletterForm } from "./NewsletterForm";

const socialIcon: Record<string, typeof Instagram> = { Instagram, YouTube: Youtube, X: Twitter, Facebook };
export function Footer() {
  const [year] = useState(() => new Date().getFullYear());
  const col = (title: string, links: { label: string; href: string }[]) => (
    <div><h3 className="text-xs font-bold uppercase tracking-[.25em] text-accent">{title}</h3>
      <ul className="mt-5 space-y-3 text-sm text-white/70">{links.map((l) => <li key={l.label}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>)}</ul></div>
  );
  return (
    <footer className="bg-ink pt-20 text-white">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <p className="font-display text-5xl">{site.shortName}<span className="text-accent">.</span></p>
            <p className="mt-4 max-w-xs text-sm text-white/60">{site.description}</p>
            <div className="mt-6 flex gap-2">{site.social.map((s) => { const I = socialIcon[s.label] ?? Instagram; return <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full border border-white/20 hover:bg-accent hover:text-ink"><I size={16} /></a>; })}</div>
          </div>
          {col("Shop", site.footer.shop)}{col("Support", site.footer.support)}
          <div><h3 className="text-xs font-bold uppercase tracking-[.25em] text-accent">Stay in the loop</h3><div className="mt-5"><NewsletterForm dark /></div>
            <ul className="mt-6 space-y-2 text-sm text-white/70"><li className="flex gap-2"><Mail size={15} className="mt-0.5 shrink-0" />{site.contact.email}</li><li className="flex gap-2"><Phone size={15} className="mt-0.5 shrink-0" />{site.contact.phone}</li><li className="flex gap-2"><MapPin size={15} className="mt-0.5 shrink-0" />{site.contact.address}</li></ul></div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row">
          <p>© {year} {site.name}. All rights reserved.</p>
          <p className="flex gap-5">{site.footer.legal.map((l) => <Link key={l.label} href={l.href} className="hover:text-white">{l.label}</Link>)}</p>
        </div>
      </Container>
    </footer>
  );
}
