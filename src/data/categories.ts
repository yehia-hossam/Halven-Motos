import type { Category, Color } from "@/types";
export const categories: Category[] = [
  { slug: "sport", name: "Sport Bikes", blurb: "Track-bred precision", color: "#c2185b" },
  { slug: "naked", name: "Naked Bikes", blurb: "Raw, upright, alive", color: "#1e40af" },
  { slug: "adventure", name: "Adventure Bikes", blurb: "Any road, no road", color: "#9a5b34" },
  { slug: "touring", name: "Touring Bikes", blurb: "Continents in comfort", color: "#7c3aed" },
  { slug: "cruiser", name: "Cruiser Bikes", blurb: "Low, long, effortless", color: "#d71920" },
  { slug: "electric", name: "Electric Bikes", blurb: "Silent, instant torque", color: "#6b8f00" },
];
export const accessoryCategories = [
  { slug: "helmets", name: "Helmets" }, { slug: "gloves", name: "Gloves" }, { slug: "jackets", name: "Riding Jackets" },
  { slug: "boots", name: "Boots" }, { slug: "protection", name: "Protection" }, { slug: "bags", name: "Bags" }, { slug: "parts", name: "Parts" },
];
export const paints: Record<string, Color> = {
  magenta: { name: "Magenta Satin", hex: "#c2185b" }, sapphire: { name: "Deep Sapphire", hex: "#1e40af" },
  copper: { name: "Cocoa Copper", hex: "#9a5b34" }, violet: { name: "Violet Pearl", hex: "#7c3aed" },
  black: { name: "Obsidian Black", hex: "#1b1b20" }, white: { name: "Glacier White", hex: "#e9e9ee" },
  red: { name: "Signal Red", hex: "#d71920" }, green: { name: "Forest Green", hex: "#2f6b4f" },
  sand: { name: "Dune Sand", hex: "#c7b08a" }, lime: { name: "Volt Lime", hex: "#a3d900" }, grey: { name: "Titan Grey", hex: "#6b7280" },
};
export const heroSlides = [
  { slug: "apex-rr-1000", paint: paints.magenta }, { slug: "viper-s-800", paint: paints.sapphire },
  { slug: "nomad-gt-1250", paint: paints.copper }, { slug: "meridian-tour-1600", paint: paints.violet },
];
