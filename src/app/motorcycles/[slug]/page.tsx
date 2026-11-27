import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/products/ProductDetail";
import { getMotorcycleBySlug, getMotorcycles } from "@/services/products.service";

type Props = { params: { slug: string } };
export async function generateStaticParams() { return (await getMotorcycles()).map((m) => ({ slug: m.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = await getMotorcycleBySlug(params.slug);
  return m ? { title: m.name, description: m.description, openGraph: { title: m.name, description: m.description } } : {};
}
export default async function Page({ params }: Props) {
  const m = await getMotorcycleBySlug(params.slug); if (!m) notFound();
  return <ProductDetail product={m} />;
}
