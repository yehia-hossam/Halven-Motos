"use client";
import Link from "next/link";
import { X } from "lucide-react";
import { Button, Container, EmptyState } from "@/components/ui";
import { ProductImage } from "./art";
import { motorcycles } from "@/data/motorcycles";
import { useStore } from "@/store";
import { formatPrice } from "@/lib/utils";
import type { Motorcycle } from "@/types";

type Row = [string, (m: Motorcycle) => string, ((m: Motorcycle) => number)?, ("high" | "low")?];
const rows: Row[] = [
  ["Price", (m) => formatPrice(m.price), (m) => m.price, "low"], ["Engine capacity", (m) => (m.cc ? `${m.cc} cc` : "Electric")], ["Horsepower", (m) => `${m.hp} hp`, (m) => m.hp, "high"],
  ["Torque", (m) => `${m.torque} Nm`, (m) => m.torque, "high"], ["Top speed", (m) => `${m.topSpeed} km/h`, (m) => m.topSpeed, "high"], ["0–100 km/h", (m) => `${m.acceleration} s`, (m) => m.acceleration, "low"],
  ["Weight", (m) => `${m.weight} kg`, (m) => m.weight, "low"], ["Fuel capacity", (m) => (m.fuel ? `${m.fuel} L` : "Battery")],
  ["Dimensions (L×W×H)", (m) => `${m.dims.length}×${m.dims.width}×${m.dims.height} mm`], ["Seat height", (m) => `${m.dims.seatHeight} mm`],
];

export function CompareView() {
  const { compare, toggleCompare, clearCompare, addToCart, toast } = useStore();
  const list = compare.map((s) => motorcycles.find((m) => m.slug === s)).filter((m): m is Motorcycle => !!m);
  const options = motorcycles.filter((m) => !compare.includes(m.slug));
  if (!list.length) return <Container><EmptyState title="Nothing to compare yet" text="Use the compare icon on any motorcycle, or pick from the list below." action={<div className="flex flex-wrap justify-center gap-2">{motorcycles.slice(0, 3).map((m) => <Button key={m.slug} size="sm" variant="outline" onClick={() => toggleCompare(m.slug)}>+ {m.name}</Button>)}</div>} /></Container>;
  return (
    <Container className="pb-24">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        {list.length < 3 && <select aria-label="Add motorcycle" value="" onChange={(e) => e.target.value && toggleCompare(e.target.value)} className="rounded-full border border-ink/20 bg-white px-4 py-2.5 text-xs font-semibold uppercase"><option value="">+ Add motorcycle</option>{options.map((m) => <option key={m.slug} value={m.slug}>{m.name}</option>)}</select>}
        <Button variant="ghost" size="sm" onClick={clearCompare}>Clear all</Button>
      </div>
      <div className="overflow-x-auto rounded-3xl bg-white">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead><tr><th className="w-48 p-4" />{list.map((m) => (
            <th key={m.slug} className="p-4 text-left align-top"><div className="relative"><button aria-label={`Remove ${m.name}`} onClick={() => toggleCompare(m.slug)} className="absolute right-2 top-2 z-10 grid h-8 w-8 place-items-center rounded-full bg-white shadow"><X size={14} /></button>
              <ProductImage product={m} className="aspect-[4/3] rounded-2xl" /></div><Link href={`/motorcycles/${m.slug}`} className="mt-3 block text-lg font-extrabold uppercase hover:underline">{m.name}</Link>
              <Button size="sm" className="mt-2" onClick={() => { addToCart({ kind: "motorcycle", slug: m.slug, color: m.colors[0].name, qty: 1 }); toast("Added to cart"); }}>Add to cart</Button></th>))}</tr></thead>
          <tbody>{rows.map(([label, fmt, num, best]) => {
            const vals = num ? list.map(num) : []; const target = vals.length > 1 && best ? (best === "high" ? Math.max(...vals) : Math.min(...vals)) : null;
            return <tr key={label} className="border-t border-ink/10"><th scope="row" className="p-4 text-left text-xs font-bold uppercase tracking-wider text-ink/60">{label}</th>
              {list.map((m) => <td key={m.slug} className={`p-4 font-semibold ${target !== null && num!(m) === target ? "bg-accent/30" : ""}`}>{fmt(m)}</td>)}</tr>;
          })}</tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-ink/50">Highlighted cells show the best value in each row.</p>
    </Container>
  );
}
