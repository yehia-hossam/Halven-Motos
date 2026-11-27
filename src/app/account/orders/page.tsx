import type { Metadata } from "next";
import { OrdersView } from "@/components/layout/AccountViews";
import { PageHeader } from "@/components/ui";
export const metadata: Metadata = { title: "Orders", description: "Orders · HalvenMotos customer account (demo UI)." };
export default function Page() {
  return (<><PageHeader title="Orders" crumbs={[{ label: "Home", href: "/" }, { label: "Account", href: "/account" }, { label: "Orders" }]} /><OrdersView /></>);
}
