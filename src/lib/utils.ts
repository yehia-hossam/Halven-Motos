import { site } from "@/config/site";
export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");
const fmt = new Intl.NumberFormat(site.currency.locale, { style: "currency", currency: site.currency.code, maximumFractionDigits: 0 });
export const formatPrice = (n: number) => fmt.format(n);
export const discountPct = (price: number, original?: number) => (original ? Math.round((1 - price / original) * 100) : 0);
export const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const hexToRgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Linear interpolation between two hex colors; used to blend hero backgrounds from one scalar progress value. */
export function lerpHex(a: string, b: string, t: number) {
  const [ar, ag, ab] = hexToRgb(a); const [br, bg, bb] = hexToRgb(b);
  return `rgb(${Math.round(ar + (br - ar) * t)},${Math.round(ag + (bg - ag) * t)},${Math.round(ab + (bb - ab) * t)})`;
}
