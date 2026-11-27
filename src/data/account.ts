import type { Order } from "@/types";
// Demo order history shown in the account UI. Replace with an API call in services.
export const demoOrders: Order[] = [
  { id: "HM-20481", date: "2026-10-12", status: "Delivered", total: 898, items: ["Carbon Pro Full-Face Helmet", "Track Leather Gloves"] },
  { id: "HM-20617", date: "2026-11-03", status: "Shipped", total: 18900, items: ["Apex RR 1000"] },
  { id: "HM-20702", date: "2026-11-21", status: "Processing", total: 219, items: ["Expedition Tail Bag 45L"] },
];
