"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Search,
  ArrowRight,
  ShoppingBag,
  RefreshCw,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Mountain,
  Zap,
} from "lucide-react";
import { PRODUCTS, Product } from "@/data/products";
import { AGENCY_CONFIG } from "@/config/agency";
import { formatVnd } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import { ProductImage } from "./ProductImage";

interface QuickPrompt {
  id: string;
  label: string;
  query: string;
  reason: string;
  productIds: string[];
}

const QUICK_PROMPTS: QuickPrompt[] = [
  {
    id: "xe-dap-48v",
    label: "Xe đạp điện 4 bình (48V-14Ah)",
    query: "Xe đạp điện 4 bình (48V-14Ah)",
    reason:
      "Gợi ý chuẩn cho xe đạp điện M133, Nijia, Cap-A, Asama dùng hộp 4 bình nhỏ 48V:",
    productIds: ["passion-4814ah", "phylion-4812d", "zman-4812ah"],
  },
  {
    id: "xe-may-60v",
    label: "Xe máy điện 5 bình đi xa (60V-24Ah)",
    query: "Xe máy điện 5 bình đi xa (60V-24Ah)",
    reason:
      "Gợi ý bộ 5 bình 60V đi xa, bền bỉ cho Vespa, Xmen, Dibao, Yadea, JVCeco:",
    productIds: ["passion-6024ah", "passion-6036-2ah", "phylion-6030"],
  },
  {
    id: "nang-cap-lithium",
    label: "Nâng cấp Pin Lithium nhẹ xe",
    query: "Nâng cấp Pin Lithium nhẹ xe",
    reason:
      "Giảm 65% trọng lượng xe, tích hợp mạch BMS chống cháy nổ chuẩn Phylion (PSG):",
    productIds: ["phylion-4824", "phylion-4812d", "phylion-7224"],
  },
  {
    id: "deo-doc",
    label: "Đường đèo dốc Gia Lai / Kon Tum",
    query: "Đường đèo dốc Gia Lai / Kon Tum",
    reason:
      "Dòng xả khỏe, giữ áp ổn định khi chở 2 người leo dốc dài phố núi Tây Nguyên:",
    productIds: ["passion-6036-2ah", "passion-6024ah", "phylion-7224"],
  },
];

function matchProductsByQuery(input: string): {
  products: Product[];
  reason: string;
} {
  const q = input.trim().toLowerCase();
  if (!q) {
    return {
      products: [
        PRODUCTS.find((p) => p.id === "passion-6024ah")!,
        PRODUCTS.find((p) => p.id === "passion-4814ah")!,
        PRODUCTS.find((p) => p.id === "phylion-4824")!,
      ].filter(Boolean),
      reason:
        "3 bộ bình & Pin Lithium được nhiều khách hàng chọn lắp tại Gia Lai, Kon Tum, Phú Yên:",
    };
  }

  const preset = QUICK_PROMPTS.find(
    (p) =>
      p.query.toLowerCase() === q || p.label.toLowerCase() === q
  );
  if (preset) {
    return {
      products: preset.productIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p)),
      reason: preset.reason,
    };
  }

  // Smart weighted keyword matching
  const tokens = q
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/\s+/)
    .filter(Boolean);

  const scored = PRODUCTS.map((product) => {
    const rawHay = [
      product.name,
      product.modelCode,
      product.brandLabel,
      product.series,
      product.vehicleLabel,
      product.voltageSystem,
      product.capacityAh,
      product.summary,
      ...product.compatibleVehicles,
      ...product.searchKeywords,
    ]
      .join(" ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    let score = 0;
    for (const token of tokens) {
      if (rawHay.includes(token)) score += 3;
    }
    if (
      (q.includes("dốc") || q.includes("đèo") || q.includes("gia lai") || q.includes("kon tum")) &&
      product.hillClimbingRecommended
    ) {
      score += 5;
    }
    if (
      (q.includes("nhẹ") || q.includes("lithium") || q.includes("pin") || q.includes("bms")) &&
      product.categoryType === "lithium"
    ) {
      score += 5;
    }
    if ((q.includes("đạp") || q.includes("133") || q.includes("nijia") || q.includes("14ah")) && product.vehicleGroup === "xe-dap-dien") {
      score += 4;
    }
    if ((q.includes("5 bình") || q.includes("60v") || q.includes("vespa") || q.includes("xmen")) && product.voltageSystem === "60V") {
      score += 4;
    }
    if ((q.includes("6 bình") || q.includes("72v")) && (product.voltageSystem === "72V" || product.voltageSystem === "76V")) {
      score += 5;
    }
    return { product, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.product);

  if (scored.length === 0) {
    return {
      products: [
        PRODUCTS.find((p) => p.id === "passion-4822-3ah")!,
        PRODUCTS.find((p) => p.id === "passion-6024ah")!,
        PRODUCTS.find((p) => p.id === "phylion-4824")!,
      ].filter(Boolean),
      reason: `Chưa khớp chính xác "${input}" — dưới đây là 3 mã lắp vừa 90% xe điện hiện nay:`,
    };
  }

  return {
    products: scored,
    reason: `Gợi ý phù hợp cho "${input}":`,
  };
}

export function HeroFinder() {
  const { addToCart } = useStore();
  const [query, setQuery] = useState("");
  const [activeChip, setActiveChip] = useState<string | null>(null);

  const recommendation = useMemo(() => matchProductsByQuery(query), [query]);

  const handleChipClick = (chip: QuickPrompt) => {
    setActiveChip(chip.id);
    setQuery(chip.query);
  };

  return (
    <section
      id="tim-binh-thong-minh"
      className="mx-auto max-w-[1280px] px-4 pt-5 sm:px-6 lg:pt-6"
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* LEFT COLUMN (~68%): Smart Battery Finder (TheBookland AI Finder inspired) */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy via-[#0B3B70] to-slate-900 p-5 text-white shadow-lg sm:p-7 lg:col-span-8">
          {/* Decorative glow */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-lime-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-orange-500/15 blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-lime-300 ring-1 ring-white/15">
              <Sparkles className="h-3.5 w-3.5" />
              Tìm bình thông minh · Chính hãng Cửu Hội
            </div>

            <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-[34px]">
              Tìm bộ ắc quy / pin chuẩn cho xe điện của bạn
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200/90">
              Nhập tên xe, số bình đang dùng hoặc nhu cầu quãng đường — hệ thống gợi ý đúng mã{" "}
              <strong className="text-lime-300">Passion</strong>,{" "}
              <strong className="text-white">Zman</strong> hoặc{" "}
              <strong className="text-sky-300">Pin Phylion</strong> chính hãng Cửu Hội.
            </p>

            {/* Interactive Search Input */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-5 flex items-center rounded-full bg-white p-1.5 pl-4 shadow-md ring-2 ring-white/20 focus-within:ring-lime-400"
            >
              <Search className="mr-2.5 h-4 w-4 shrink-0 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveChip(null);
                }}
                placeholder="VD: Vespa 5 bình, xe đạp điện M133, leo dốc Gia Lai, nâng cấp Pin Lithium..."
                className="w-full bg-transparent text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveChip(null);
                  }}
                  className="mr-2 text-xs font-semibold text-slate-400 hover:text-slate-700"
                >
                  Xóa
                </button>
              )}
              <button
                type="submit"
                aria-label="Tìm bộ bình phù hợp"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-cta px-4 py-2 text-xs font-bold text-white transition hover:bg-cta-hover"
              >
                <span className="hidden sm:inline">Gợi ý ngay</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* 4 Quick Suggestion Chips */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-300">
                Gợi ý nhanh:
              </span>
              {QUICK_PROMPTS.map((chip) => {
                const isSelected = activeChip === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => handleChipClick(chip)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      isSelected
                        ? "bg-lime-400 text-slate-950 shadow-sm"
                        : "bg-white/10 text-slate-100 ring-1 ring-white/15 hover:bg-white/20"
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>

            {/* Live Instant Recommendation Cards */}
            <div className="mt-5 rounded-xl border border-white/15 bg-slate-950/35 p-3.5 backdrop-blur-sm">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-lime-300">
                  {recommendation.reason}
                </p>
                <Link
                  href="/danh-muc/tat-ca"
                  className="hidden shrink-0 text-xs font-semibold text-slate-300 hover:text-white sm:inline"
                >
                  Xem toàn bộ kho →
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {recommendation.products.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col justify-between rounded-xl bg-white p-2.5 text-slate-900 shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex items-center gap-2.5">
                      <Link
                        href={`/san-pham/${product.slug}`}
                        className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-white"
                      >
                        <ProductImage
                          src={product.images[0]}
                          alt={product.shortName}
                          modelCode={product.modelCode}
                          aspectClass="aspect-square"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <span className="inline-block rounded bg-lime-100 px-1.5 py-0.5 text-[10px] font-bold text-lime-800 tabular-nums">
                          {product.miniSpecTag}
                        </span>
                        <Link
                          href={`/san-pham/${product.slug}`}
                          className="mt-0.5 line-clamp-2 block text-xs font-extrabold leading-snug text-slate-900 hover:text-[#0B3B70]"
                        >
                          {product.shortName}
                        </Link>
                      </div>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-1.5 border-t border-slate-100 pt-2">
                      <div>
                        <div className="text-xs font-extrabold text-cta tabular-nums">
                          {AGENCY_CONFIG.pricingMode === "show_price"
                            ? formatVnd(product.packPrice)
                            : "Liên hệ giá"}
                        </div>
                        <div className="text-[10px] text-slate-500">
                          {product.packCount > 1
                            ? `Trọn bộ ${product.packCount} bình`
                            : "1 Pack BMS"}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Link
                          href={`/san-pham/${product.slug}`}
                          className="rounded-full border border-slate-200 px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
                        >
                          Chi tiết
                        </Link>
                        <button
                          type="button"
                          onClick={() => addToCart(product.id, "pack", 1, false)}
                          aria-label={`Thêm ${product.shortName} vào giỏ`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-white transition hover:bg-cta"
                        >
                          <ShoppingBag className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (~32%): Trade-In & Wholesale Promo Vertical Card */}
        <div className="flex flex-col gap-4 lg:col-span-4">
          {/* Top Main Promo Card */}
          <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-orange-200/80 bg-gradient-to-br from-orange-50 via-white to-lime-50 p-5 shadow-sm">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-cta/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-cta">
                <RefreshCw className="h-3.5 w-3.5" />
                Ưu đãi 3 tỉnh Gia Lai · Kon Tum · Phú Yên
              </div>

              <h2 className="mt-3 text-xl font-extrabold leading-snug text-navy">
                Thu bình cũ đổi bình mới — Chiết khấu sỉ cho đại lý &amp; tiệm sửa xe
              </h2>

              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Trừ thẳng tới <strong className="text-cta tabular-nums">750.000 ₫/bộ</strong> khi đổi bình cũ tại nhà. Chính sách giá sỉ xưởng, hỗ trợ bảo hành đổi mới nhanh ngay tại kho khu vực.
              </p>

              <ul className="mt-4 space-y-2 text-xs font-medium text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-lime-600" />
                  <span>Đo sạc &amp; kiểm tra tải động cơ miễn phí tại nhà</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mountain className="h-4 w-4 shrink-0 text-[#0B3B70]" />
                  <span>Đủ mã leo dốc Tây Nguyên &amp; chống nóng miền Trung</span>
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="h-4 w-4 shrink-0 text-cta" />
                  <span>Hỗ trợ đổi bình chì lên Pin Lithium Phylion BMS</span>
                </li>
              </ul>
            </div>

            <div className="mt-5 space-y-2.5">
              <Link
                href="/bao-gia-si"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-cta px-4 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-cta-hover"
              >
                <Building2 className="h-4 w-4" />
                Nhận bảng giá sỉ Đại lý / Tiệm sửa xe
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/danh-muc/uu-dai-tron-bo"
                className="flex w-full items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-navy transition hover:border-navy hover:bg-slate-50"
              >
                Xem ưu đãi thay bình trọn bộ
              </Link>
            </div>
          </div>

          {/* Bottom Compact Orange Strip Card (TheBookland "Thư viện tiết kiệm" cadence) */}
          <Link
            href="/dat-hang"
            className="group flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-cta to-orange-500 px-5 py-4 text-white shadow-sm transition hover:brightness-105"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-lg font-extrabold tabular-nums">
                -20%
              </div>
              <div>
                <div className="text-sm font-extrabold leading-tight">
                  Thay trọn bộ + Đổi bình cũ
                </div>
                <div className="mt-0.5 text-xs text-orange-100">
                  Lắp tận nơi 30–60 phút · Bảo hành đổi phồng 7–10T
                </div>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Subtle Certified Strip */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-lime-600" />
          {AGENCY_CONFIG.warrantySummary.origin}
        </span>
        <span className="hidden sm:inline">{AGENCY_CONFIG.priceNote}</span>
      </div>
    </section>
  );
}
