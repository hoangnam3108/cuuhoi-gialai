"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal, RotateCcw, Search } from "lucide-react";
import { Product, ProductBrand, VehicleGroup, VoltageSystem } from "@/data/products";
import { AGENCY_CONFIG } from "@/config/agency";
import { ProductCard } from "./ProductCard";

interface CategoryCatalogClientProps {
  initialProducts: Product[];
  initialQuery?: string;
}

export function CategoryCatalogClient({
  initialProducts,
  initialQuery = "",
}: CategoryCatalogClientProps) {
  const showPrice = AGENCY_CONFIG.pricingMode === "show_price";
  const [brandFilter, setBrandFilter] = useState<ProductBrand | "all">("all");
  const [vehicleFilter, setVehicleFilter] = useState<VehicleGroup | "all">("all");
  const [voltageFilter, setVoltageFilter] = useState<VoltageSystem | "all">("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "name-asc">("featured");
  const [keyword, setKeyword] = useState(initialQuery);

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const list = initialProducts.filter((p) => {
      if (brandFilter !== "all" && p.brand !== brandFilter) return false;
      if (vehicleFilter !== "all" && p.vehicleGroup !== vehicleFilter) return false;
      if (voltageFilter !== "all" && p.voltageSystem !== voltageFilter) return false;
      if (q) {
        const hay = [
          p.name,
          p.modelCode,
          p.brandLabel,
          p.voltageSystem,
          p.capacityAh,
          p.vehicleLabel,
          ...p.searchKeywords,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.packPrice - b.packPrice);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.packPrice - a.packPrice);
    }
    if (sortBy === "name-asc") {
      return [...list].sort((a, b) => a.shortName.localeCompare(b.shortName, "vi"));
    }
    return [...list].sort(
      (a, b) => Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller))
    );
  }, [initialProducts, brandFilter, vehicleFilter, voltageFilter, sortBy, keyword]);

  const hasFilters =
    brandFilter !== "all" ||
    vehicleFilter !== "all" ||
    voltageFilter !== "all" ||
    keyword.trim().length > 0;

  const resetFilters = () => {
    setBrandFilter("all");
    setVehicleFilter("all");
    setVoltageFilter("all");
    setKeyword("");
    setSortBy("featured");
  };

  return (
    <div className="mt-6">
      {/* Multi-Condition Filter Bar */}
      <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3.5">
          <div className="flex items-center gap-2 text-sm font-extrabold text-navy">
            <SlidersHorizontal className="h-4 w-4 text-cta" />
            Bộ lọc sản phẩm ({filtered.length} mã)
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Lọc nhanh mã bình..."
                className="w-44 rounded-full border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-800 focus:border-[#0B3B70] focus:outline-none sm:w-56"
              />
            </div>

            <select
              aria-label="Sắp xếp sản phẩm"
              value={sortBy}
              onChange={(e) =>
                setSortBy(
                  e.target.value as
                    | "featured"
                    | "price-asc"
                    | "price-desc"
                    | "name-asc"
                )
              }
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#0B3B70] focus:outline-none"
            >
              <option value="featured">Sắp xếp: Phổ biến</option>
              <option value="name-asc">Tên sản phẩm: A → Z</option>
              {showPrice && (
                <>
                  <option value="price-asc">Giá: Thấp đến cao</option>
                  <option value="price-desc">Giá: Cao đến thấp</option>
                </>
              )}
            </select>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-300"
              >
                <RotateCcw className="h-3 w-3" />
                Xóa lọc
              </button>
            )}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* Thương hiệu */}
          <div>
            <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Thương hiệu
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { val: "all", label: "Tất cả" },
                { val: "passion", label: "Passion" },
                { val: "phylion", label: "Pin Phylion" },
                { val: "zman", label: "Zman" },
              ].map((item) => (
                <button
                  key={item.val}
                  type="button"
                  onClick={() => setBrandFilter(item.val as ProductBrand | "all")}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    brandFilter === item.val
                      ? "bg-navy text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-navy"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Loại xe */}
          <div>
            <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Loại xe điện
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { val: "all", label: "Tất cả xe" },
                { val: "xe-dap-dien", label: "Xe đạp điện" },
                { val: "xe-may-dien", label: "Xe máy điện" },
              ].map((item) => (
                <button
                  key={item.val}
                  type="button"
                  onClick={() => setVehicleFilter(item.val as VehicleGroup | "all")}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    vehicleFilter === item.val
                      ? "bg-passion text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-passion"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Điện áp */}
          <div>
            <div className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Hệ điện áp
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { val: "all", label: "Tất cả" },
                { val: "48V", label: "48V (4 bình)" },
                { val: "60V", label: "60V (5 bình)" },
                { val: "64V", label: "64V LFP" },
                { val: "72V", label: "72V (6 bình)" },
                { val: "76V", label: "76.8V LFP" },
              ].map((item) => (
                <button
                  key={item.val}
                  type="button"
                  onClick={() => setVoltageFilter(item.val as VoltageSystem | "all")}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition tabular-nums ${
                    voltageFilter === item.val
                      ? "bg-[#0B3B70] text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-[#0B3B70]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
          <h3 className="text-base font-extrabold text-slate-900">
            Không tìm thấy sản phẩm khớp bộ lọc hiện tại
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Hãy thử xóa bớt điều kiện lọc hoặc xem toàn bộ 16 mã ắc quy &amp; pin chính hãng Cửu Hội.
          </p>
          <div className="mt-4 flex justify-center gap-2">
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-full bg-navy px-5 py-2 text-xs font-bold text-white hover:bg-cta"
            >
              Đặt lại bộ lọc
            </button>
            <Link
              href="/danh-muc/tat-ca"
              className="rounded-full border border-slate-300 bg-white px-5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              Xem tất cả sản phẩm
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
