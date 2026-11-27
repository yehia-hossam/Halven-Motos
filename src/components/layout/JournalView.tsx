"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Container, EmptyState, Button } from "@/components/ui";
import { ArticleCard } from "@/components/home/HomeSections";
import { journalArticles, journalCategories } from "@/data/journal";
import { cn } from "@/lib/utils";

export function JournalView() {
  const [q, setQ] = useState(""); const [cat, setCat] = useState("All");
  const list = useMemo(() => journalArticles.filter((a) => (cat === "All" || a.category === cat) && `${a.title} ${a.excerpt}`.toLowerCase().includes(q.toLowerCase())), [q, cat]);
  const [featured, ...rest] = list; const filtering = q || cat !== "All";
  return (
    <Container className="py-16">
      <div className="flex flex-wrap items-center gap-3">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">{["All", ...journalCategories].map((c) => <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={cn("whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider", cat === c ? "border-ink bg-ink text-white" : "border-ink/20")}>{c}</button>)}</div>
        <div className="ml-auto flex min-w-[220px] items-center gap-2 rounded-full border border-ink/15 bg-white px-4"><Search size={16} /><input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search articles" placeholder="Search articles" className="w-full bg-transparent py-2.5 text-sm outline-none" /></div>
      </div>
      {list.length === 0 ? <EmptyState title="No articles found" text="Try a different search or category." action={<Button onClick={() => { setQ(""); setCat("All"); }}>Reset</Button>} /> : (
        <div className="mt-12">
          {!filtering && featured && <div className="mb-14 grid gap-8 lg:grid-cols-2"><ArticleCard article={featured} /><div className="flex flex-col justify-center"><p className="text-xs font-bold uppercase tracking-[.3em] text-steel">Featured story</p><p className="mt-4 text-lg leading-relaxed text-ink/70">{featured.excerpt}</p></div></div>}
          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{(filtering ? list : rest).map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
        </div>)}
    </Container>
  );
}
