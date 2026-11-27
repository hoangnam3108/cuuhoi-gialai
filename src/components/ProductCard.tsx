"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag, ShieldCheck, RefreshCw } from "lucide-react";
import { Product } from "@/data/products";
import { AGENCY_CONFIG } from "@/config/agency";
import { calcDiscountPercent, formatVnd } from "@/lib/format";
import { useStore } from "@/context/StoreContext";
import { ProductImage } from "./ProductImage";

interface ProductCardProps {
  product: Product;
  compact?: boolean;
  darkSurface?: boolean;
}

export function ProductCard({
  product,
  compact = false,
  darkSurface = false,
}: ProductCardProps) {
  const { addToCart } = useStore();
  const showPrice = AGENCY_CONFIG.pricingMode === "show_price";
  const displayPrice = product.packPrice;
  const originalPrice = product.packOriginalPrice;
  const discount = calcDiscountPercent(displayPrice, originalPrice);

  return (
    <div
      className={`group flex h-full flex-col overflow-hidden rounded-xl border bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover ${
        darkSurface
          ? "border-white/15 shadow-sm"
          : "border-slate-200 shadow-card"
      }`}
    >
      {/* Image Zone (1:1 white surface with clean non-overlapping badges) */}
      <Link
        href={`/san-pham/${product.slug}`}
        className="relative block border-b border-slate-100 bg-white"
      >
        <ProductImage
          src={product.images[0]}
          alt={product.name}
          modelCode={product.modelCode}
          specBadge={product.miniSpecTag}
          brandLabel={product.brandLabel}
          aspectClass="aspect-square"
        />

        {/* Top-left badge: compact on mobile, full on sm+ */}
        <div className="pointer-events-none absolute left-1.5 top-1.5 sm:left-2 sm:top-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-navy/90 px-1.5 py-0.5 text-[9px] font-semibold text-white backdrop-blur-sm sm:px-2 sm:text-[10px]">
            <ShieldCheck className="h-2.5 w-2.5 shrink-0 text-lime-400 sm:h-3 sm:w-3" />
            <span className="sm:hidden">Chính hãng</span>
            <span className="hidden sm:inline">Chính hãng Cửu Hội</span>
          </span>
        </div>

        {/* Top-right badge */}
        <div className="pointer-events-none absolute right-1.5 top-1.5 sm:right-2 sm:top-2">
          {showPrice && discount > 0 && (
            <span className="inline-flex items-center rounded-md bg-cta px-1.5 py-0.5 text-[9px] font-extrabold text-white tabular-nums sm:hidden">
              -{discount}%
            </span>
          )}
          <span className="hidden items-center rounded-md bg-lime-100 px-1.5 py-0.5 text-[10px] font-bold text-lime-800 ring-1 ring-lime-300/60 sm:inline-flex">
            {product.warrantyBadge}
          </span>
        </div>

        {/* Bottom mini spec tag */}
        <div className="pointer-events-none absolute bottom-1.5 left-1.5 right-1.5 sm:bottom-2 sm:left-2 sm:right-auto">
          <span className="inline-flex max-w-full items-center truncate rounded-full bg-slate-900/80 px-2 py-0.5 text-[9px] font-semibold text-white tabular-nums backdrop-blur-sm sm:px-2.5 sm:text-[10px]">
            {product.miniSpecTag}
          </span>
        </div>
      </Link>

      {/* Info Zone */}
      <div
        className={`flex flex-1 flex-col ${
          compact ? "p-2.5 sm:p-3" : "p-2.5 sm:p-3.5"
        }`}
      >
        <div className="mb-1 flex items-center justify-between gap-1 text-[10px] sm:text-[11px]">
          <span className="truncate font-bold uppercase tracking-wide text-[#0B3B70]">
            {product.brandLabel} · {product.voltageSystem}
          </span>
          <span className="shrink-0 whitespace-nowrap font-medium text-slate-500">
            {product.packCount > 1 ? `Bộ ${product.packCount}` : "1 Pack"}
          </span>
        </div>

        {/* Model code always visible even on narrow mobile */}
        <Link
          href={`/san-pham/${product.slug}`}
          className="line-clamp-2 min-h-[2.25rem] text-xs font-extrabold leading-snug text-slate-900 transition-colors hover:text-[#0B3B70] sm:min-h-[2.5rem] sm:text-sm"
        >
          <span className="sm:hidden">{product.shortName}</span>
          <span className="hidden sm:inline">{product.name}</span>
        </Link>

        {/* Warranty tag on mobile */}
        <div className="mt-1 sm:hidden">
          <span className="inline-block rounded bg-lime-100 px-1.5 py-0.5 text-[9px] font-bold text-lime-800">
            {product.warrantyBadge}
          </span>
        </div>

        {/* Trade-in mini note */}
        <div className="mt-1.5 flex items-center gap-1 text-[10px] font-semibold text-lime-700 sm:text-[11px]">
          <RefreshCw className="h-3 w-3 shrink-0" />
          <span className="truncate tabular-nums">
            {showPrice
              ? `Đổi cũ -${formatVnd(product.tradeInPerPack).replace(" ₫", "₫")}`
              : "Hỗ trợ thu đổi bình cũ"}
          </span>
        </div>

        {/* Bottom Price / Contact & Add to quote cart */}
        <div className="mt-auto flex items-end justify-between gap-1.5 pt-2.5 sm:gap-2 sm:pt-3">
          {showPrice ? (
            <div className="min-w-0">
              <div className="hidden text-[10px] font-medium text-slate-500 sm:block">
                {product.packCount > 1
                  ? `Trọn bộ ${product.packCount} bình`
                  : "Trọn pack BMS"}
              </div>
              <div className="whitespace-nowrap text-sm font-extrabold leading-tight text-cta tabular-nums sm:text-base">
                {formatVnd(displayPrice).replace(" ₫", "₫")}
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-1">
                <span className="whitespace-nowrap text-[10px] text-slate-400 line-through tabular-nums sm:text-xs">
                  {formatVnd(originalPrice).replace(" ₫", "₫")}
                </span>
                {discount > 0 && (
                  <span className="hidden rounded bg-orange-100 px-1.5 py-0.5 text-[10px] font-bold text-cta tabular-nums sm:inline">
                    -{discount}%
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="min-w-0">
              <div className="whitespace-nowrap text-xs font-extrabold leading-tight text-cta sm:text-sm">
                Liên hệ báo giá
              </div>
              <div className="mt-0.5 truncate text-[10px] font-medium text-slate-500 sm:text-[11px]">
                Giá sỉ đại lý · Theo thời điểm
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => addToCart(product.id, "pack", 1, false)}
            aria-label={`Thêm ${product.shortName} vào giỏ báo giá`}
            title={showPrice ? "Thêm trọn bộ vào giỏ" : "Thêm vào danh sách báo giá"}
            className="flex h-8 w-8 shrink-0 items-center justify-center gap-1.5 rounded-full bg-navy text-xs font-semibold text-white transition-all hover:bg-cta active:scale-95 sm:h-9 sm:w-auto sm:px-3"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {showPrice ? "Thêm giỏ" : "Báo giá"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
