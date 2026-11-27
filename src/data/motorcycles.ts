import type { Dimensions, Motorcycle, Color } from "@/types";
import { paints as p } from "./categories";

// Typical dimensions per category; override per bike if needed.
const dimsByCategory: Record<string, Dimensions> = {
  sport: { length: 2080, width: 720, height: 1130, wheelbase: 1415, seatHeight: 830 },
  naked: { length: 2060, width: 800, height: 1090, wheelbase: 1430, seatHeight: 815 },
  adventure: { length: 2260, width: 960, height: 1450, wheelbase: 1560, seatHeight: 860 },
  touring: { length: 2490, width: 980, height: 1420, wheelbase: 1650, seatHeight: 780 },
  cruiser: { length: 2380, width: 900, height: 1120, wheelbase: 1640, seatHeight: 700 },
  electric: { length: 2040, width: 780, height: 1100, wheelbase: 1400, seatHeight: 800 },
};

type Spec = [cc: number, hp: number, tq: number, top: number, acc: number, wt: number, fuel: number];
function bike(slug: string, name: string, brand: string, category: string, price: number, originalPrice: number | undefined,
  s: Spec, engine: string, rating: number, reviews: number, stock: number, colors: Color[], description: string, features: string[]): Motorcycle {
  return {
    kind: "motorcycle", id: slug, slug, name, brand, category, price, originalPrice, cc: s[0], hp: s[1], torque: s[2], topSpeed: s[3],
    acceleration: s[4], weight: s[5], fuel: s[6], engine, dims: dimsByCategory[category], colors, rating, reviews, stock, description, features,
  };
}

export const motorcycles: Motorcycle[] = [
  bike("apex-rr-1000", "Apex RR 1000", "Halven Racing", "sport", 18900, 20900, [999, 210, 112, 299, 2.9, 198, 16],
    "999cc inline-four, DOHC, 16 valves, liquid cooled", 4.9, 214, 6, [p.magenta, p.black, p.white, p.red],
    "The Apex RR distills a decade of racing into a motorcycle you can ride home. Titanium valve gear, a lightweight aluminium twin-spar frame and a six-axis IMU keep 210 horsepower perfectly composed.",
    ["Six-axis IMU with cornering ABS", "Quickshifter up and down", "Carbon winglets", "Launch and wheelie control"]),
  bike("viper-s-800", "Viper S 800", "Halven", "naked", 10400, undefined, [798, 115, 87, 230, 3.4, 178, 15],
    "798cc parallel-triple, DOHC, liquid cooled", 4.7, 168, 12, [p.sapphire, p.black, p.grey],
    "A snarling triple in a razor-sharp chassis. The Viper S is the naked bike that turns every junction into a good decision.",
    ["Five ride modes", "5-inch TFT dash", "Slipper clutch", "Full-LED lighting"]),
  bike("nomad-gt-1250", "Nomad GT 1250", "Halven", "adventure", 16900, 18200, [1254, 136, 143, 215, 3.6, 249, 22],
    "1254cc boxer-twin, variable cam timing", 4.8, 192, 8, [p.copper, p.sand, p.green, p.black],
    "Built for 40,000 kilometre journeys. Long-travel semi-active suspension, a 22-litre tank and adaptive cruise make the Nomad the most capable way across a continent.",
    ["Semi-active suspension", "Adaptive cruise control", "Heated grips and seat", "Tubeless spoked wheels"]),
  bike("meridian-tour-1600", "Meridian Tour 1600", "Halven Heritage", "touring", 23900, undefined, [1600, 120, 170, 200, 4.4, 363, 25],
    "1600cc inline-six, smooth and silent", 4.9, 131, 4, [p.violet, p.black, p.white],
    "Six cylinders, zero fatigue. The Meridian pairs effortless torque with a reclining pillion seat, 200-watt audio and weather protection that makes rain optional.",
    ["Inline-six engine", "Electric windscreen", "Integrated navigation", "Reverse gear"]),
  bike("outlaw-cruiser-1200", "Outlaw 1200", "Halven Heritage", "cruiser", 13200, 14400, [1202, 90, 108, 175, 4.8, 255, 13],
    "1202cc air-cooled V-twin, torque-tuned", 4.6, 156, 9, [p.red, p.black, p.sand],
    "Low, long and unapologetically analogue. A hand-welded steel frame, bar-end mirrors and a V-twin with the kind of exhaust note that turns heads two blocks away.",
    ["Hand-finished steel tank", "Belt final drive", "Ride-by-wire", "Cruise control"]),
  bike("volt-e1", "Volt E1", "Halven Electric", "electric", 15900, 16900, [0, 109, 220, 200, 3.2, 224, 0],
    "Permanent-magnet motor, 17.3 kWh battery, 280 km range", 4.5, 97, 10, [p.lime, p.black, p.white],
    "Instant torque, zero noise, no clutch. The Volt E1 charges to 80% in 40 minutes and brings the quiet side of speed to the city and the open road.",
    ["Fast-charge CCS2", "Regenerative braking modes", "Over-the-air updates", "Keyless start"]),
  bike("stratos-sp-600", "Stratos SP 600", "Halven Racing", "sport", 11800, undefined, [599, 124, 66, 262, 3.1, 186, 17],
    "599cc inline-four, 16,000 rpm redline", 4.7, 143, 7, [p.sapphire, p.white, p.red],
    "A screaming supersport that rewards precise riders. Short gearing, a stiff chassis and a 16,000 rpm redline make the Stratos a track-day weapon on the street.",
    ["Quickshifter", "Track mode", "Adjustable footpegs", "Lithium battery"]),
  bike("ghost-x-900", "Ghost X 900", "Halven", "naked", 12600, 13500, [890, 120, 93, 225, 3.3, 189, 14],
    "890cc parallel-twin, 270-degree crank", 4.8, 121, 5, [p.grey, p.copper, p.black],
    "A stripped, stealthy roadster with a flat-black soul. The 270-degree twin delivers a rumble that feels like a V-twin with sharper reflexes.",
    ["270-degree crank twin", "Cornering lights", "Aluminium swingarm", "Smartphone connectivity"]),
];
