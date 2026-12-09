import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/data/fenestration";
import {
  buildProductMetadata,
  buildProductSchemas,
  getRelatedProducts,
} from "@/lib/seo";
import ProductDetailClient from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) {
    return { title: "Product Not Found | Glazmark Fenestration" };
  }
  return buildProductMetadata(product, { indexable: false });
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) notFound();

  const relatedProducts = getRelatedProducts(product.id);
  const schemas = buildProductSchemas(product);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
      />
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
    </>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F4F6F8]" />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
