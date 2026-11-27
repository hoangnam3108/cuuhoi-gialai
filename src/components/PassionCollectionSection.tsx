"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BatteryCharging } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "./ProductCard";

type PassionTab = "all" | "xe-dap-48v" | "xe-may-48v" | "graphene-60v";

const PASSION_TABS: { key: PassionTab; label: string }[] = [
  { key: "all", label: "Tất cả" },
  { key: "xe-dap-48v", label: "Xe đạp điện 48V-14Ah" },
  { key: "xe-may-48v", label: "Xe máy điện 48V-22.3Ah" },
  { key: "graphene-60v", label: "Graphene King 60V" },
];

export function PassionCollectionSection() {
  const [activeTab, setActiveTab] = useState<PassionTab>("all");

  const items = useMemo(() => {
    const passionAll = PRODUCTS.filter((p) => p.brand === "passion");
    if (activeTab === "all") return passionAll;
    return passionAll.filter((p) => p.passionFilterGroup === activeTab);
  }, [activeTab]);

  return (
    <section className="mx-auto max-w-[1280px] px-4 pt-12 sm:px-6 lg:pt-14">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-passion-dark">
            <BatteryCharging className="h-4 w-4 text-passion" />
            Bộ sưu tập Ắc quy Passion
          </div>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Ắc quy Passion — Chính hãng Cửu Hội
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Chì mới tinh khiết 100%, vỏ ABS nguyên sinh chống phồng, dây chuyền sản xuất Robot độ chính xác 99.9%.
          </p>
        </div>

        <Link
          href="/danh-muc/ac-quy-passion"
          className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-cta hover:underline"
        >
          Xem tất cả Passion
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Filter Tabs */}
      <div
        className="mt-5 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Lọc Ắc quy Passion theo dòng xe"
      >
        {PASSION_TABS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                active
                  ? "bg-passion text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-passion hover:text-passion-dark"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Subtle Zman Cross-link Bar */}
      <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <span className="rounded bg-navy px-2 py-0.5 text-[10px] font-bold uppercase text-white">
            Dòng kinh tế &amp; Tải nặng
          </span>
          <div className="mt-1 text-sm font-bold text-slate-900">
            Cần Ắc quy Zman chính hãng Cửu Hội (12Ah · 20Ah · 32Ah · 39Ah)?
          </div>
          <p className="text-xs text-slate-500">
            Giải pháp tối ưu chi phí cho khách lẻ &amp; nguồn hàng chiết khấu cao cho tiệm sửa xe 3 tỉnh.
          </p>
        </div>
        <Link
          href="/danh-muc/ac-quy-zman"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-navy bg-white px-4 py-2 text-xs font-bold text-navy transition hover:bg-navy hover:text-white"
        >
          Xem Ắc quy Zman
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  );
}
