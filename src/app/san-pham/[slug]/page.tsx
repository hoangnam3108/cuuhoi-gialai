import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getProductBySlug, PRODUCTS } from "@/data/products";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Sản phẩm" };
  return {
    title: `${product.name} — Chính hãng Cửu Hội`,
    description: product.summary,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.brand === product.brand || p.vehicleGroup === product.vehicleGroup)
  ).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-navy">
          Trang chủ
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={
            product.brand === "passion"
              ? "/danh-muc/ac-quy-passion"
              : product.brand === "phylion"
              ? "/danh-muc/pin-lithium-phylion"
              : "/danh-muc/ac-quy-zman"
          }
          className="hover:text-navy"
        >
          {product.brandLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-slate-800">{product.shortName}</span>
      </nav>

      <div className="mt-5">
        <ProductDetailClient product={product} />
      </div>

      {/* Related Products */}
      <section className="mt-14 border-t border-slate-200 pt-10">
        <h2 className="text-xl font-extrabold text-navy sm:text-2xl">
          Sản phẩm tương tự &amp; Đề xuất nâng cấp
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
