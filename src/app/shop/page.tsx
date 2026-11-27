import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogView } from "@/components/products/CatalogView";
import { PageHeader, ProductSkeleton, Container } from "@/components/ui";
import { getMotorcycles } from "@/services/products.service";

export const metadata: Metadata = { title: "Motorcycles", description: "Browse the full HalvenMotos range: sport, naked, adventure, touring, cruiser and electric motorcycles." };

export default async function ShopPage() {
  const items = await getMotorcycles();
  return (
    <>
      <PageHeader kicker="The range" title="Motorcycles" crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]} intro="Eight machines, six categories, one obsession: making every kilometre feel exactly the way you imagined it." />
      <Suspense fallback={<Container className="grid gap-6 py-12 sm:grid-cols-3"><ProductSkeleton /><ProductSkeleton /><ProductSkeleton /></Container>}><CatalogView kind="motorcycle" items={items} /></Suspense>
    </>
  );
}
