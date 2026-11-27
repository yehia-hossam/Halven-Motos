import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogView } from "@/components/products/CatalogView";
import { PageHeader, ProductSkeleton, Container } from "@/components/ui";
import { getAccessories } from "@/services/products.service";

export const metadata: Metadata = { title: "Accessories", description: "Helmets, gloves, jackets, boots, protection, bags and parts engineered for HalvenMotos riders." };

export default async function AccessoriesPage() {
  const items = await getAccessories();
  return (
    <>
      <PageHeader kicker="Gear & parts" title="Accessories" crumbs={[{ label: "Home", href: "/" }, { label: "Accessories" }]} intro="Certified protection and thoughtful upgrades, tested by the same riders who test our motorcycles." />
      <Suspense fallback={<Container className="grid gap-6 py-12 sm:grid-cols-3"><ProductSkeleton /><ProductSkeleton /><ProductSkeleton /></Container>}><CatalogView kind="accessory" items={items} /></Suspense>
    </>
  );
}
