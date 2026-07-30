import { notFound } from "next/navigation";
import { ProductPageTemplate } from "@/components/ProductPage/ProductPageTemplate";
import { getAllProductSlugs, getProductDetail } from "@/components/ProductPage/product-details";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProductSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductDetail(slug);
  if (!product) return { title: "LUMÉ" };
  return {
    title: `LUMÉ | ${product.name}`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductDetail(slug);
  if (!product) notFound();

  return <ProductPageTemplate product={product} />;
}
