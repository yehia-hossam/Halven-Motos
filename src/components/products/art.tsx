import { Briefcase, Footprints, Hand, HardHat, Shirt, Shield, Wrench } from "lucide-react";
import type { Product } from "@/types";

/* ============================================================
   BikeArt — رسم SVG واقعي لدراجة نارية
   ============================================================ */
const views = ["0 0 600 340", "300 40 300 300", "0 60 320 280"];

export function BikeArt({
  color,
  view = 0,
  label,
}: {
  color: string;
  view?: number;
  label: string;
}) {
  const uid = `bike-${view}`;
  return (
    <svg
      viewBox={views[view] ?? views[0]}
      role="img"
      aria-label={label}
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id={`${uid}-paint`} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="18%" stopColor={color} />
          <stop offset="55%" stopColor={color} />
          <stop offset="85%" stopColor="#000" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={`${uid}-gloss`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0f2f7" />
          <stop offset="45%" stopColor="#9aa0ac" />
          <stop offset="55%" stopColor="#5a5f6b" />
          <stop offset="100%" stopColor="#2a2c33" />
        </linearGradient>
        <linearGradient id={`${uid}-chrome`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#c4c8d2" />
          <stop offset="60%" stopColor="#6b707c" />
          <stop offset="100%" stopColor="#dfe2ea" />
        </linearGradient>
        <radialGradient id={`${uid}-tire`} cx="0.45" cy="0.4" r="0.6">
          <stop offset="0%" stopColor="#3a3d46" />
          <stop offset="55%" stopColor="#14151a" />
          <stop offset="100%" stopColor="#05060a" />
        </radialGradient>
        <radialGradient id={`${uid}-shadow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#000" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${uid}-light`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fffbe0" />
          <stop offset="60%" stopColor="#fff7c9" />
          <stop offset="100%" stopColor="#ffd44a" stopOpacity="0.2" />
        </radialGradient>
        <filter id={`${uid}-soft`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      <ellipse
        cx="300"
        cy="315"
        rx="250"
        ry="22"
        fill={`url(#${uid}-shadow)`}
        filter={`url(#${uid}-soft)`}
      />

      <g strokeLinecap="round" strokeLinejoin="round">
        {/* عجل خلفي */}
        <g>
          <circle cx="110" cy="250" r="72" fill={`url(#${uid}-tire)`} />
          <circle cx="110" cy="250" r="64" fill="none" stroke="#0a0b0f" strokeWidth="3" />
          <circle cx="110" cy="250" r="52" fill="none" stroke={`url(#${uid}-chrome)`} strokeWidth="5" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * 45 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={110 + 14 * Math.cos(a)}
                y1={250 + 14 * Math.sin(a)}
                x2={110 + 48 * Math.cos(a)}
                y2={250 + 48 * Math.sin(a)}
                stroke={`url(#${uid}-chrome)`}
                strokeWidth="4"
              />
            );
          })}
          <circle cx="110" cy="250" r="14" fill={`url(#${uid}-metal)`} />
          <circle cx="110" cy="250" r="5" fill="#e5e7ef" />
        </g>

        {/* عجل أمامي */}
        <g>
          <circle cx="490" cy="250" r="72" fill={`url(#${uid}-tire)`} />
          <circle cx="490" cy="250" r="64" fill="none" stroke="#0a0b0f" strokeWidth="3" />
          <circle cx="490" cy="250" r="52" fill="none" stroke={`url(#${uid}-chrome)`} strokeWidth="5" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i * 45 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={490 + 14 * Math.cos(a)}
                y1={250 + 14 * Math.sin(a)}
                x2={490 + 48 * Math.cos(a)}
                y2={250 + 48 * Math.sin(a)}
                stroke={`url(#${uid}-chrome)`}
                strokeWidth="4"
              />
            );
          })}
          <circle cx="490" cy="250" r="14" fill={`url(#${uid}-metal)`} />
          <circle cx="490" cy="250" r="5" fill="#e5e7ef" />
        </g>

        {/* ذراع خلفي */}
        <path d="M110 250 L270 230" stroke="#1a1b22" strokeWidth="14" fill="none" />
        <path d="M110 250 L270 230" stroke="#4a4d58" strokeWidth="4" fill="none" />

        {/* شوكة أمامية */}
        <path d="M480 150 L495 250" stroke={`url(#${uid}-chrome)`} strokeWidth="11" fill="none" />
        <path d="M478 150 L470 245" stroke="#8d92a0" strokeWidth="6" fill="none" />

        {/* محرك */}
        <rect x="240" y="185" width="150" height="65" rx="14" fill="#1a1b22" />
        <rect x="240" y="185" width="150" height="65" rx="14" fill={`url(#${uid}-metal)`} fillOpacity="0.4" />
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={i} x1="315" y1={195 + i * 11} x2="375" y2={195 + i * 11} stroke="#0a0b0f" strokeWidth="3" />
        ))}

        {/* شكمان */}
        <path d="M255 240 L100 228 C86 226 80 212 92 206" stroke={`url(#${uid}-chrome)`} strokeWidth="16" fill="none" />
        <path d="M255 240 L100 228 C86 226 80 212 92 206" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" fill="none" />

        {/* خزان */}
        <path d="M195 155 C245 90 335 86 390 125 L455 158 L410 188 L255 192 Z" fill={`url(#${uid}-paint)`} />
        <path d="M205 155 C250 105 330 100 382 130" stroke={`url(#${uid}-gloss)`} strokeWidth="12" fill="none" />

        {/* فيرينج */}
        <path d="M390 125 L480 142 L463 196 L410 188 Z" fill={color} />
        <path d="M390 125 L480 142 L463 196 L410 188 Z" fill="#000" fillOpacity="0.3" />
        <path d="M395 135 L470 150" stroke="#fff" strokeOpacity="0.25" strokeWidth="4" />

        {/* مقعد */}
        <path d="M118 155 C150 132 205 138 238 155 L226 178 L126 178 Z" fill="#0f1014" />
        <path d="M125 157 C155 138 200 142 230 157" stroke="#3a3b46" strokeWidth="2" fill="none" />

        {/* مقود */}
        <path d="M435 122 L472 95 L478 104 L450 135 Z" fill="#0f1014" />
        <path d="M428 128 L455 100" stroke={`url(#${uid}-chrome)`} strokeWidth="6" />

        {/* مصباح */}
        <ellipse cx="470" cy="145" rx="14" ry="9" fill={`url(#${uid}-light)`} />
        <ellipse cx="470" cy="145" rx="6" ry="4" fill="#fffbe0" />

        <path d="M258 192 L335 192" stroke="#fff" strokeOpacity="0.3" strokeWidth="2" />
      </g>
    </svg>
  );
}

/* ============================================================
   GearArt — رسم SVG لقطع الغيار
   ============================================================ */
const icons: Record<string, typeof Shield> = {
  helmets: HardHat,
  gloves: Hand,
  jackets: Shirt,
  boots: Footprints,
  protection: Shield,
  bags: Briefcase,
  parts: Wrench,
};

export function GearArt({
  color,
  category,
  label,
}: {
  color: string;
  category: string;
  label: string;
}) {
  const Icon = icons[category] ?? Shield;
  const uid = `gear-${category}`;

  return (
    <div role="img" aria-label={label} className="grid h-full w-full place-items-center">
      <div
        className="relative grid aspect-square w-1/2 place-items-center rounded-[28%] shadow-2xl ring-1 ring-white/10"
        style={{ background: `linear-gradient(135deg, ${color}, #0b0b10)` }}
      >
        <div className="pointer-events-none absolute inset-0 rounded-[28%] bg-gradient-to-b from-white/25 via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-0 rounded-[28%] shadow-[inset_0_-12px_24px_rgba(0,0,0,0.45)]" />
        <Icon className="relative h-1/2 w-1/2 text-white/90 drop-shadow-lg" strokeWidth={1.25} />
      </div>
    </div>
  );
}

/* ============================================================
   ProductImage — الإطار النهائي
   ============================================================ */
const bgs = [
  "from-[#e9e5db] to-[#cfc9ba]",
  "from-[#dcdfe6] to-[#b9bfcc]",
  "from-[#e8e0d4] to-[#d3c3ab]",
];

export function ProductImage({
  product,
  colorIndex = 0,
  view = 0,
  className = "",
}: {
  product: Product;
  colorIndex?: number;
  view?: number;
  className?: string;
}) {
  const color = product.colors[colorIndex]?.hex ?? product.colors[0].hex;
  const label = `${product.name} in ${product.colors[colorIndex]?.name ?? "standard finish"}`;

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${bgs[view % 3]} ${className}`}>
      <div className="absolute inset-x-[10%] bottom-[10%] h-[8%] rounded-full bg-black/25 blur-xl" />
      <div className="relative h-full w-full p-[6%]">
        {product.kind === "motorcycle" ? (
          <BikeArt color={color} view={view} label={label} />
        ) : (
          <GearArt color={color} category={product.category} label={label} />
        )}
      </div>
    </div>
  );
}