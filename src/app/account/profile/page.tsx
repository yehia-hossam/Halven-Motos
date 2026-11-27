import type { Metadata } from "next";
import { ProfileView } from "@/components/layout/AccountViews";
import { PageHeader } from "@/components/ui";
export const metadata: Metadata = { title: "Profile", description: "Profile · HalvenMotos customer account (demo UI)." };
export default function Page() {
  return (<><PageHeader title="Profile" crumbs={[{ label: "Home", href: "/" }, { label: "Account", href: "/account" }, { label: "Profile" }]} /><ProfileView /></>);
}
