import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { PageHeader } from "@/components/ui";
export const metadata: Metadata = { title: "Cart", description: "Review your HalvenMotos cart." };
export default function CartPage() {
  return (<><PageHeader title="Your cart" crumbs={[{ label: "Home", href: "/" }, { label: "Cart" }]} /><div className="h-12" /><CartView /></>);
}
