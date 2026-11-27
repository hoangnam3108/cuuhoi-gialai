"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Zap, ArrowRight, CheckCircle2 } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "./ProductCard";

type PhylionTab = "all" | "48v-12ah" | "48v-24ah" | "72v-24ah";

const PHYLION_TABS: { key: PhylionTab; label: string }[] = [
  { key: "all", label: "Tất cả Pin Phylion" },
  { key: "48v-12ah", label: "48V - 12Ah" },
  { key: "48v-24ah", label: "48V - 24Ah / 60V" },
  { key: "72v-24ah", label: "72V - 24Ah / LFP" },
];

const COMPARISON_ROWS = [
  {
    criteria: "Trọng lượng bộ bình",
    passion: "16.8 – 35 kg (4–5 bình axit-chì)",
    phylion: "4.7 – 13.6 kg (Nhẹ hơn ~65%, xách tay dễ dàng)",
  },
  {
    criteria: "Tuổi thọ & Chu kỳ sạc",
    passion: "500 – 1.500 chu kỳ (1.5 – 4 năm)",
    phylion: "1.200 – 2.000+ chu kỳ (3 – 7 năm)",
  },
  {
    criteria: "Tốc độ sạc & Bảo vệ",
    passion: "6 – 8 giờ · Sạc ngay sau khi để nguội 30 phút",
    phylion: "4 – 5 giờ · Tích hợp mạch BMS chống quá sạc/cháy nổ",
  },
  {
    criteria: "Chi phí đầu tư ban đầu",
    passion: "Tiết kiệm (từ 1.39 – 2.85 triệu/bộ chưa trừ bình cũ)",
    phylion: "Cao hơn ban đầu (từ 4.45 triệu), tối ưu chi phí dài hạn",
  },
  {
    criteria: "Nhu cầu phù hợp nhất",
    passion: "Đi học/đi làm phổ thông, sạc tại nhà, ngân sách hợp lý",
    phylion: "Cần xe nhẹ dắt dễ, nhà chung cư tháo pin sạc, chạy cường độ cao",
  },
];

export function PhylionCollectionSection() {
  const [activeTab, setActiveTab] = useState<PhylionTab>("all");

  const items = useMemo(() => {
    const all = PRODUCTS.filter((p) => p.brand === "phylion");
    if (activeTab === "all") return all.slice(0, 4);
    return all.filter((p) => p.phylionFilterGroup === activeTab);
  }, [activeTab]);

  return (
    <section className="mx-auto max-w-[1280px] px-4 pt-12 sm:px-6 lg:pt-14">
      <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0B3B70]">
              <Zap className="h-4 w-4 text-cta" />
              Pin Lithium Phylion (PSG) · Nhập khẩu chính ngạch
            </div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Nâng cấp Pin Lithium Phylion — Nhẹ xe &amp; An toàn BMS
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Thương hiệu pin xe điện hàng đầu thế giới thành lập từ 2003, phân phối độc quyền bởi Cửu Hội tại Việt Nam.
            </p>
          </div>

          <Link
            href="/danh-muc/pin-lithium-phylion"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-[#0B3B70] hover:underline"
          >
            Xem đủ 8 mã Pin Phylion
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Voltage Filter Tabs */}
        <div
          className="mt-5 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Lọc Pin Lithium Phylion theo điện áp"
        >
          {PHYLION_TABS.map((tab) => {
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
                    ? "bg-[#0B3B70] text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#0B3B70] hover:text-[#0B3B70]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Visual Comparison Table: Passion vs Phylion */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 bg-navy px-5 py-4 text-white sm:px-6">
            <div className="text-[11px] font-bold uppercase tracking-wider text-lime-400">
              Bảng so sánh trực quan
            </div>
            <h3 className="mt-0.5 text-lg font-extrabold">
              Nên chọn Ắc quy Axit-chì Passion hay Pin Lithium Phylion?
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <th className="w-1/4 px-5 py-3.5 font-bold">Tiêu chí so sánh</th>
                  <th className="w-[37.5%] px-5 py-3.5 font-extrabold text-passion-dark">
                    Ắc quy Axit-chì Passion
                  </th>
                  <th className="w-[37.5%] px-5 py-3.5 font-extrabold text-[#0B3B70]">
                    Pin Lithium Phylion (BMS)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.criteria} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5 font-bold text-slate-900">
                      {row.criteria}
                    </td>
                    <td className="px-5 py-3.5 text-slate-700">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-passion" />
                        <span>{row.passion}</span>
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-slate-700">
                      <span className="inline-flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0B3B70]" />
                        <span>{row.phylion}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
