"use client";
import { Link2, Share2, Twitter, Facebook } from "lucide-react";
import { site } from "@/config/site";
import { useStore } from "@/store";

export function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const toast = useStore((s) => s.toast); const url = `${site.url}/journal/${slug}`;
  const b = "grid h-10 w-10 place-items-center rounded-full border border-ink/20 hover:bg-ink hover:text-white";
  return (
    <div className="flex items-center gap-2"><Share2 size={16} className="mr-1" />
      <a className={b} aria-label="Share on X" target="_blank" rel="noreferrer" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`}><Twitter size={15} /></a>
      <a className={b} aria-label="Share on Facebook" target="_blank" rel="noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}><Facebook size={15} /></a>
      <button className={b} aria-label="Copy link" onClick={() => { void navigator.clipboard?.writeText(url); toast("Link copied"); }}><Link2 size={15} /></button>
    </div>
  );
}
