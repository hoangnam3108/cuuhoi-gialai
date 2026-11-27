import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  CheckCircle2,
  Mountain,
  ChevronRight,
} from "lucide-react";
import { AGENCY_CONFIG, ProvinceKey, getBranchById } from "@/config/agency";
import { PROVINCE_SEO_DATA } from "@/data/provinces";
import { getProductBySlug } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

const VALID_PROVINCES: ProvinceKey[] = ["gia-lai", "kon-tum", "phu-yen"];

export function generateStaticParams() {
  return VALID_PROVINCES.map((tinh) => ({ tinh }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tinh: string }>;
}) {
  const { tinh } = await params;
  const data = PROVINCE_SEO_DATA[tinh as ProvinceKey];
  if (!data) return { title: "Khu vực phân phối" };
  return {
    title: data.fullTitle,
    description: data.metaDescription,
  };
}

export default async function ProvinceSeoPage({
  params,
}: {
  params: Promise<{ tinh: string }>;
}) {
  const { tinh } = await params;
  if (!VALID_PROVINCES.includes(tinh as ProvinceKey)) {
    notFound();
  }

  const provinceKey = tinh as ProvinceKey;
  const seo = PROVINCE_SEO_DATA[provinceKey];
  const branch = getBranchById(provinceKey);
  const recommendedProducts = seo.recommendedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:py-10">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-navy">
          Trang chủ
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-slate-800">
          Đại lý tại {seo.name}
        </span>
      </nav>

      {/* Hero */}
      <div className="mt-4 grid grid-cols-1 gap-6 rounded-2xl bg-gradient-to-br from-navy via-[#0B3B70] to-slate-900 p-6 text-white lg:grid-cols-12 lg:p-8">
        <div className="lg:col-span-8">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-lime-400/20 px-3 py-1 text-xs font-bold text-lime-300 ring-1 ring-lime-400/30">
            <MapPin className="h-3.5 w-3.5" />
            Đại lý chính thức Ắc quy Cửu Hội — Khu vực {seo.name}
          </div>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
            {seo.heroTitle}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-200">
            {seo.heroSubtitle}
          </p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <a
              href={`tel:${branch.phoneTel}`}
              className="inline-flex items-center gap-2 rounded-full bg-cta px-5 py-2.5 text-xs font-bold text-white hover:bg-cta-hover tabular-nums"
            >
              <Phone className="h-4 w-4" />
              Gọi lắp tận nơi: {branch.phone}
            </a>
            <a
              href={branch.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0068FF] px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
            >
              <MessageCircle className="h-4 w-4" />
              Nhắn Zalo đại lý {seo.name}
            </a>
            <a
              href={branch.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2.5 text-xs font-bold text-white ring-1 ring-white/20 hover:bg-white/20"
            >
              <Navigation className="h-4 w-4" />
              Chỉ đường Google Maps
            </a>
          </div>
        </div>

        <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm lg:col-span-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-lime-300">
            Thông tin đại lý {seo.name}
          </div>
          <p className="mt-2 text-sm font-bold text-white">{branch.address}</p>
          <p className="mt-2 text-xs text-slate-200">
            Giờ làm việc: {AGENCY_CONFIG.workingHours}
          </p>
          <ul className="mt-3 space-y-1.5 text-xs text-slate-200">
            {seo.shippingHighlights.map((item) => (
              <li key={item} className="flex items-start gap-1.5">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Terrain Advice & Districts Coverage */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cta">
            <Mountain className="h-4 w-4" />
            Tư vấn kỹ thuật theo địa hình địa phương
          </div>
          <h2 className="mt-1 text-xl font-extrabold text-navy">
            {seo.terrainTitle}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
            {seo.terrainAdvice}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <h2 className="text-base font-extrabold text-navy">
            Phạm vi giao &amp; lắp đặt tại {seo.name}
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {seo.districts.map((dist) => (
              <span
                key={dist}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
              >
                {dist}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Products for this Province */}
      <section className="mt-10">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-navy sm:text-2xl">
              Top bình ắc quy &amp; Pin khuyên dùng tại {seo.name}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Sẵn hàng tại đại lý {branch.city} — hỗ trợ giao lắp nhanh, thu đổi bình cũ theo giá thời điểm.
            </p>
          </div>
          <Link
            href="/danh-muc/tat-ca"
            className="text-xs font-bold text-cta hover:underline"
          >
            Xem tất cả →
          </Link>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {recommendedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Local FAQ */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
        <h2 className="text-lg font-extrabold text-navy">
          Câu hỏi thường gặp của khách hàng tại {seo.name}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {seo.localFaq.map((item) => (
            <div
              key={item.q}
              className="rounded-xl border border-slate-200 bg-white p-4"
            >
              <h3 className="text-sm font-extrabold text-slate-900">
                {item.q}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
