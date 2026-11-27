import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { CATEGORY_MAP, PRODUCTS } from "@/data/products";
import { CategoryCatalogClient } from "@/components/CategoryCatalogClient";

export function generateStaticParams() {
  return Object.keys(CATEGORY_MAP).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = CATEGORY_MAP[slug];
  if (!meta) {
    return { title: "Danh mục sản phẩm" };
  }
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { slug } = await params;
  const { q } = await searchParams;
  const meta = CATEGORY_MAP[slug];

  if (!meta) {
    notFound();
  }

  const initialProducts = PRODUCTS.filter(meta.filter);

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-navy">
          Trang chủ
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-slate-800">{meta.title}</span>
      </nav>

      {/* Category Header */}
      <div className="mt-4 rounded-2xl border border-slate-200 bg-gradient-to-r from-navy via-[#0B3B70] to-slate-900 p-6 text-white">
        <div className="text-[11px] font-extrabold uppercase tracking-wider text-lime-300">
          {meta.eyebrow}
        </div>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
          {meta.title}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-200">{meta.description}</p>

        {/* Quick Category Switcher Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { slug: "tat-ca", label: "Tất cả" },
            { slug: "ac-quy-passion", label: "Ắc quy Passion" },
            { slug: "pin-lithium-phylion", label: "Pin Lithium Phylion" },
            { slug: "ac-quy-zman", label: "Ắc quy Zman" },
            { slug: "xe-dap-dien-48v", label: "Xe đạp điện 48V" },
            { slug: "xe-may-dien-60v", label: "Xe máy điện 60V" },
          ].map((cat) => (
            <Link
              key={cat.slug}
              href={`/danh-muc/${cat.slug}`}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                cat.slug === slug
                  ? "bg-lime-400 text-slate-950"
                  : "bg-white/10 text-slate-200 hover:bg-white/20"
              }`}
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>

      <CategoryCatalogClient
        initialProducts={initialProducts}
        initialQuery={q || ""}
      />
    </div>
  );
}
