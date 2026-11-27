import type { Metadata } from "next";
import { WishlistView } from "@/components/products/WishlistView";
import { PageHeader } from "@/components/ui";
export const metadata: Metadata = { title: "Wishlist", description: "Your saved motorcycles and gear." };
export default function WishlistPage() {
  return (<><PageHeader title="Wishlist" crumbs={[{ label: "Home", href: "/" }, { label: "Wishlist" }]} /><div className="h-12" /><WishlistView /></>);
}
