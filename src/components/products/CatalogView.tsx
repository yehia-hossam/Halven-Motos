"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { Button, CloseButton, Container, Dropdown, EmptyState, Overlay } from "@/components/ui";
import { ProductCard } from "./ProductCard";
import { accessoryCategories, categories } from "@/data/categories";
import { cn, formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

type Sort = "featured" | "price-asc" | "price-desc" | "rating" | "power";
const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
const ccBands = [["all", "Any"], ["lt600", "Under 600 cc"], ["600", "600–1000 cc"], ["gt1000", "Over 1000 cc"], ["ev", "Electric"]] as const;

/** One catalog UI for both motorcycles and accessories; facets switch on `kind`. */
export function CatalogView({ kind, items }: { kind: Product["kind"]; items: Product[] }) {
  const params = useSearchParams(); const isBike = kind === "motorcycle";
  const cats = isBike ? categories.map((c) => ({ slug: c.slug, name: c.name })) : accessoryCategories;
  const maxPrice = Math.max(...items.map((i) => i.price));
  const [q, setQ] = useState(""); const [sel, setSel] = useState<string[]>(() => (params.get("category") ? [params.get("category")!] : []));
  const [brands, setBrands] = useState<string[]>([]); const [colors, setColors] = useState<string[]>([]);
  const [cc, setCc] = useState<string>("all"); const [price, setPrice] = useState(maxPrice); const [inStock, setInStock] = useState(false);
  const [sort, setSort] = useState<Sort>("featured"); const [drawer, setDrawer] = useState(false);

  const brandList = useMemo(() => Array.from(new Set(items.flatMap((i) => (i.kind === "motorcycle" ? [i.brand] : [])))), [items]);
  const colorList = useMemo(() => Array.from(new Map(items.flatMap((i) => i.colors).map((c) => [c.name, c.hex])).entries()), [items]);

  const results = useMemo(() => {
    const out = items.filter((p) => {
      if (q && !`${p.name} ${p.category}`.toLowerCase().includes(q.toLowerCase())) return false;
      if (sel.length && !sel.includes(p.category)) return false;
      if (p.price > price) return false;
      if (inStock && p.stock === 0) return false;
      if (colors.length && !p.colors.some((c) => colors.includes(c.name))) return false;
      if (p.kind === "motorcycle") {
        if (brands.length && !brands.includes(p.brand)) return false;
        if (cc === "lt600" && !(p.cc > 0 && p.cc < 600)) return false;
        if (cc === "600" && !(p.cc >= 600 && p.cc <= 1000)) return false;
        if (cc === "gt1000" && p.cc <= 1000) return false;
        if (cc === "ev" && p.cc !== 0) return false;
      }
      return true;
    });
    const power = (p: Product) => (p.kind === "motorcycle" ? p.hp : 0);
    const s: Record<Sort, (a: Product, b: Product) => number> = {
      featured: () => 0, "price-asc": (a, b) => a.price - b.price, "price-desc": (a, b) => b.price - a.price, rating: (a, b) => b.rating - a.rating, power: (a, b) => power(b) - power(a),
    };
    return [...out].sort(s[sort]);
  }, [items, q, sel, brands, colors, cc, price, inStock, sort]);

  const reset = () => { setQ(""); setSel([]); setBrands([]); setColors([]); setCc("all"); setPrice(maxPrice); setInStock(false); };
  const Chip = ({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) => (
    <button aria-pressed={on} onClick={onClick} className={cn("rounded-full border px-3 py-1.5 text-xs font-semibold", on ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-ink")}>{children}</button>);
  const Group = ({ title, children }: { title: string; children: React.ReactNode }) => (<fieldset className="border-b border-ink/10 py-5"><legend className="mb-3 text-xs font-bold uppercase tracking-widest">{title}</legend><div className="flex flex-wrap gap-2">{children}</div></fieldset>);

  const filters = (
    <div>
      <Group title="Category">{cats.map((c) => <Chip key={c.slug} on={sel.includes(c.slug)} onClick={() => setSel(toggle(sel, c.slug))}>{c.name}</Chip>)}</Group>
      <fieldset className="border-b border-ink/10 py-5"><legend className="mb-3 text-xs font-bold uppercase tracking-widest">Max price · {formatPrice(price)}</legend>
        <input type="range" aria-label="Maximum price" min={Math.min(...items.map((i) => i.price))} max={maxPrice} step={50} value={price} onChange={(e) => setPrice(+e.target.value)} className="w-full accent-black" /></fieldset>
      {isBike && <Group title="Brand">{brandList.map((b) => <Chip key={b} on={brands.includes(b)} onClick={() => setBrands(toggle(brands, b))}>{b}</Chip>)}</Group>}
      {isBike && <Group title="Engine capacity">{ccBands.map(([v, l]) => <Chip key={v} on={cc === v} onClick={() => setCc(v)}>{l}</Chip>)}</Group>}
      <Group title="Color">{colorList.map(([n, hex]) => (
        <button key={n} aria-label={n} aria-pressed={colors.includes(n)} title={n} onClick={() => setColors(toggle(colors, n))} className={cn("h-7 w-7 rounded-full border border-black/20", colors.includes(n) && "ring-2 ring-ink ring-offset-2")} style={{ background: hex }} />))}</Group>
      <label className="flex items-center gap-3 py-5 text-xs font-bold uppercase tracking-widest"><input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="h-4 w-4 accent-black" />In stock only</label>
      <Button variant="outline" full onClick={reset}>Reset filters</Button>
    </div>
  );

  return (
    <Container className="py-12">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex min-w-[220px] flex-1 items-center gap-3 rounded-full border border-ink/15 bg-white px-5"><Search size={16} />
          <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products" placeholder={`Search ${isBike ? "motorcycles" : "accessories"}…`} className="w-full bg-transparent py-3 text-sm outline-none" /></div>
        <Button variant="outline" className="lg:hidden" onClick={() => setDrawer(true)}><SlidersHorizontal size={14} />Filters</Button>
        <Dropdown label="Sort by" value={sort} onChange={setSort} options={[{ value: "featured", label: "Featured" }, { value: "price-asc", label: "Price: low to high" }, { value: "price-desc", label: "Price: high to low" }, { value: "rating", label: "Top rated" }, ...(isBike ? [{ value: "power" as Sort, label: "Most powerful" }] : [])]} />
      </div>
      <div className="mt-8 grid gap-12 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block" aria-label="Filters"><div className="sticky top-28">{filters}</div></aside>
        <div>
          <p className="mb-6 text-sm text-ink/60" aria-live="polite">{results.length} {results.length === 1 ? "result" : "results"}</p>
          {results.length ? <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">{results.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
            : <EmptyState title="No matches" text="Try removing a filter or searching for something else." action={<Button onClick={reset}>Clear filters</Button>} />}
        </div>
      </div>
      <Overlay open={drawer} onClose={() => setDrawer(false)} side="left" label="Filters" className="h-full w-full max-w-sm p-5">
        <div className="mb-2 flex items-center justify-between"><h2 className="text-xl font-extrabold uppercase">Filters</h2><CloseButton onClick={() => setDrawer(false)} /></div>
        {filters}<Button full className="mt-4" onClick={() => setDrawer(false)}>Show {results.length} results</Button>
      </Overlay>
    </Container>
  );
}
