import type { Metadata } from "next";
import { AccountOverview } from "@/components/layout/AccountViews";
import { PageHeader } from "@/components/ui";
export const metadata: Metadata = { title: "Account", description: "Account · HalvenMotos customer account (demo UI)." };
export default function Page() {
  return (<><PageHeader title="Account" crumbs={[{ label: "Home", href: "/" }, { label: "Account", href: "/account" }]} /><AccountOverview /></>);
}
