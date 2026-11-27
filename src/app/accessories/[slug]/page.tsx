import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/products/ProductDetail";
import { getAccessories, getAccessoryBySlug } from "@/services/products.service";

type Props = { params: { slug: string } };
export async function generateStaticParams() { return (await getAccessories()).map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getAccessoryBySlug(params.slug);
  return a ? { title: a.name, description: a.description, openGraph: { title: a.name, description: a.description } } : {};
}
export default async function Page({ params }: Props) {
  const a = await getAccessoryBySlug(params.slug); if (!a) notFound();
  return <ProductDetail product={a} />;
}
