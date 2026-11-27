import type { Metadata } from "next";
import { CompareView } from "@/components/products/CompareView";
import { PageHeader } from "@/components/ui";
export const metadata: Metadata = { title: "Compare motorcycles", description: "Compare power, torque, weight, dimensions and price side by side." };
export default function ComparePage() {
  return (<><PageHeader kicker="Side by side" title="Compare" crumbs={[{ label: "Home", href: "/" }, { label: "Compare" }]} intro="Pick up to three motorcycles and see exactly where each one wins." /><div className="h-12" /><CompareView /></>);
}
