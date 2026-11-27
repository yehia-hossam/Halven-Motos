import type { Metadata } from "next";
import { AuthForm } from "@/components/layout/AccountViews";
import { PageHeader } from "@/components/ui";
export const metadata: Metadata = { title: "Register", description: "Register · HalvenMotos customer account (demo UI)." };
export default function Page() {
  return (<><PageHeader title="Register" crumbs={[{ label: "Home", href: "/" }, { label: "Account", href: "/account" }, { label: "Register" }]} /><AuthForm mode="register" /></>);
}
