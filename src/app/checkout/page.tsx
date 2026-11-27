import type { Metadata } from "next";
import { CheckoutView } from "@/components/cart/CheckoutView";
import { PageHeader } from "@/components/ui";
export const metadata: Metadata = { title: "Checkout", description: "Secure checkout for your HalvenMotos order." };
export default function CheckoutPage() {
  return (<><PageHeader title="Checkout" crumbs={[{ label: "Home", href: "/" }, { label: "Cart", href: "/cart" }, { label: "Checkout" }]} /><div className="h-12" /><CheckoutView /></>);
}
