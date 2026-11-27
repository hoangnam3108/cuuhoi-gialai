"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Flame, ArrowRight, Clock } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "./ProductCard";

type FlashTab = "all" | "black-gold" | "graphene-king" | "phylion";

const TABS: { key: FlashTab; label: string }[] = [
  { key: "all", label: "Tất cả" },
  { key: "black-gold", label: "Passion Black Gold" },
  { key: "graphene-king", label: "Passion Graphene King" },
  { key: "phylion", label: "Pin Phylion" },
];

function getSecondsUntilSundayEndVN(): number {
  const nowUtcMs = Date.now();
  const vnOffsetMs = 7 * 60 * 60 * 1000;
  const vnNow = new Date(nowUtcMs + vnOffsetMs);
  const dayOfWeek = vnNow.getUTCDay(); // 0 = Chủ Nhật, 1 = Thứ 2 ... 6 = Thứ 7
  const daysUntilSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;

  const endOfSundayVn = Date.UTC(
    vnNow.getUTCFullYear(),
    vnNow.getUTCMonth(),
    vnNow.getUTCDate() + daysUntilSunday,
    23,
    59,
    59
  );
  const diffSec = Math.floor((endOfSundayVn - (nowUtcMs + vnOffsetMs)) / 1000);
  return diffSec > 0 ? diffSec : 7 * 86400;
}

export function FlashSaleSection() {
  const [activeTab, setActiveTab] = useState<FlashTab>("all");
  const [remainingSeconds, setRemainingSeconds] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setRemainingSeconds(getSecondsUntilSundayEndVN());
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const safeSeconds = remainingSeconds ?? 0;
  const days = Math.floor(safeSeconds / 86400);
  const hours = Math.floor((safeSeconds % 86400) / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  const filteredProducts = useMemo(() => {
    const flashList = PRODUCTS.filter((p) => p.isFlashSale);
    if (activeTab === "all") return flashList;
    return flashList.filter((p) => p.flashSaleGroup === activeTab);
  }, [activeTab]);

  return (
    <section className="mx-auto max-w-[1280px] px-4 pt-10 sm:px-6 lg:pt-12">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy via-[#0F1E3A] to-[#0B3B70] p-5 shadow-lg sm:p-7">
        {/* Subtle diagonal highlight */}
        <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-orange-500/15 blur-3xl" />

        {/* Header: Title + Countdown + Quick Tabs */}
        <div className="relative z-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-cta px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
              <Flame className="h-3.5 w-3.5" />
              Ưu đãi thay bình trọn bộ · 3 tỉnh
            </div>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Thay trọn bộ tiết kiệm + Trừ tiền bình cũ ngay
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Miễn phí công lắp đặt &amp; kiểm tra sạc tại TP. Pleiku, TP. Kon Tum và TP. Tuy Hòa.
            </p>
          </div>

          {/* Countdown Box (TheBookland Flash Sale style) */}
          <div className="flex items-center gap-3 self-start rounded-xl border border-orange-400/30 bg-slate-950/60 px-4 py-3 backdrop-blur-sm lg:self-auto">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-300">
              <Clock className="h-4 w-4 text-cta" />
              <span className="hidden sm:inline">Kết thúc sau</span>
            </div>
            <div className="flex items-center gap-1.5 tabular-nums">
              {[
                { val: days, label: "Ngày" },
                { val: hours, label: "Giờ" },
                { val: minutes, label: "Phút" },
                { val: seconds, label: "Giây" },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="flex min-w-[46px] flex-col items-center rounded-lg bg-white px-2 py-1.5 text-navy"
                >
                  <span className="text-base font-extrabold leading-none">
                    {remainingSeconds === null
                      ? "--"
                      : String(unit.val).padStart(2, "0")}
                  </span>
                  <span className="mt-0.5 text-[9px] font-bold uppercase text-slate-500">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="relative z-10 mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Lọc ưu đãi theo dòng sản phẩm">
            {TABS.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.key)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                    active
                      ? "bg-lime-400 text-slate-950 shadow-sm"
                      : "bg-white/10 text-slate-200 ring-1 ring-white/15 hover:bg-white/20"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <Link
            href="/danh-muc/uu-dai-tron-bo"
            className="inline-flex items-center gap-1 text-xs font-bold text-lime-300 transition hover:text-white"
          >
            Xem tất cả ưu đãi
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 4-column desktop / 2-column mobile grid */}
        <div className="relative z-10 mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              darkSurface
            />
          ))}
        </div>
      </div>
    </section>
  );
}
