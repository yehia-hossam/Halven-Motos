import type { Accessory, Color } from "@/types";
import { paints as p } from "./categories";

const S = ["S", "M", "L", "XL"];
function gear(slug: string, name: string, category: string, price: number, originalPrice: number | undefined, colors: Color[],
  sizes: string[] | undefined, rating: number, reviews: number, stock: number, description: string, specs: Record<string, string>): Accessory {
  return { kind: "accessory", id: slug, slug, name, category, price, originalPrice, colors, sizes, rating, reviews, stock, description, specs };
}

export const accessories: Accessory[] = [
  gear("carbon-pro-helmet", "Carbon Pro Full-Face Helmet", "helmets", 649, 749, [p.black, p.white, p.magenta], S, 4.9, 88, 14,
    "A 1,350 g carbon-fibre shell with a wind-tunnel-tuned visor and an emergency-release cheek system.", { Shell: "Carbon fibre", Weight: "1,350 g", Certification: "ECE 22.06", Visor: "Pinlock-ready, anti-fog" }),
  gear("urban-modular-helmet", "Urban Modular Helmet", "helmets", 389, undefined, [p.grey, p.black], S, 4.6, 61, 20,
    "Flip-up chin bar, integrated sun visor and Bluetooth-ready speaker pockets for daily commuters.", { Shell: "Fibreglass composite", Weight: "1,650 g", Certification: "ECE 22.06", Visor: "Drop-down sun shield" }),
  gear("track-leather-gloves", "Track Leather Gloves", "gloves", 169, 199, [p.black, p.red], S, 4.8, 74, 25,
    "Kangaroo leather palms, carbon knuckle armour and a wrist strap that stays put at 250 km/h.", { Material: "Kangaroo leather", Armour: "Carbon knuckle", Touchscreen: "Yes", Fit: "Pre-curved" }),
  gear("touring-waterproof-gloves", "Touring Waterproof Gloves", "gloves", 139, undefined, [p.black, p.sand], S, 4.5, 52, 30,
    "Gore-Tex membrane, heated-grip friendly palms and a long gauntlet that seals out rain.", { Material: "Leather and textile", Membrane: "Gore-Tex", Armour: "D3O knuckle", Fit: "Regular" }),
  gear("apex-race-jacket", "Apex Race Leather Jacket", "jackets", 799, 899, [p.black, p.magenta, p.white], S, 4.9, 47, 9,
    "Full-grain cowhide with CE Level 2 armour at shoulders and elbows, and an airbag-ready back.", { Material: "1.3 mm cowhide", Armour: "CE Level 2", Airbag: "Compatible", Lining: "Removable thermal" }),
  gear("nomad-adventure-jacket", "Nomad Adventure Jacket", "jackets", 549, 599, [p.sand, p.green, p.black], S, 4.7, 66, 15,
    "Three-layer waterproof shell with 14 vents and a removable thermal liner for four-season travel.", { Material: "Cordura 500D", Armour: "CE Level 1 (L2 back)", Waterproof: "3-layer membrane", Vents: "14" }),
  gear("ridge-touring-boots", "Ridge Touring Boots", "boots", 329, undefined, [p.black, p.sand], ["40", "41", "42", "43", "44", "45"], 4.6, 58, 18,
    "Waterproof leather boots with a torsion-control ankle brace and a walkable sole.", { Material: "Full-grain leather", Waterproof: "Yes", Ankle: "Torsion brace", Sole: "Oil-resistant" }),
  gear("viper-back-protector", "Viper Level 2 Back Protector", "protection", 149, 169, [p.black], S, 4.8, 39, 22,
    "A flexible, breathable viscoelastic back protector that hardens only on impact.", { Standard: "CE EN 1621-2 Level 2", Weight: "520 g", Coverage: "Full spine", Material: "Viscoelastic foam" }),
  gear("impact-knee-guards", "Impact Knee Guards", "protection", 89, undefined, [p.black, p.grey], S, 4.4, 33, 35,
    "Slim hard-shell knee guards with adjustable straps, designed to slip under riding jeans.", { Standard: "CE Level 1", Shell: "Polypropylene", Fit: "Adjustable", Weight: "310 g" }),
  gear("expedition-tail-bag", "Expedition Tail Bag 45L", "bags", 219, 249, [p.black, p.sand, p.green], undefined, 4.7, 71, 17,
    "Roll-top waterproof tail bag with an integrated rain cover and universal strap mounts.", { Capacity: "45 L", Material: "TPU-coated nylon", Waterproof: "IP67", Mounting: "Universal straps" }),
  gear("ceramic-brake-pads", "Ceramic Sport Brake Pads", "parts", 79, undefined, [p.grey], undefined, 4.8, 120, 60,
    "Low-dust ceramic compound with consistent bite from cold to 700°C, fitting all Halven sport models.", { Compound: "Sintered ceramic", Fit: "Halven sport range", Temperature: "Up to 700 °C", Pack: "Front pair" }),
  gear("led-auxiliary-lights", "LED Auxiliary Light Kit", "parts", 199, 229, [p.black], undefined, 4.5, 44, 19,
    "A pair of 3,000-lumen CNC aluminium lights with a plug-and-play wiring harness.", { Output: "3,000 lm per light", Housing: "CNC aluminium", Rating: "IP68", Includes: "Mounts and harness" }),
];
