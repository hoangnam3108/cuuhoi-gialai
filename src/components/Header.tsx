"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Phone,
  MapPin,
  Search,
  Sparkles,
  ShoppingBag,
  MessageCircle,
  ChevronDown,
  Menu,
  X,
  Truck,
  ShieldCheck,
  RefreshCw,
  ClipboardList,
  Zap,
  BatteryCharging,
  Building2,
  BookOpen,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { AGENCY_CONFIG, ProvinceKey } from "@/config/agency";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { formatVnd } from "@/lib/format";

type MegaKey = "passion" | "phylion" | "zman" | "vehicle" | null;

export function Header() {
  const router = useRouter();
  const { province, setProvince, totals, openCart } = useStore();
  const [activeMega, setActiveMega] = useState<MegaKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMega(null);
        setSearchFocused(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMega(null);
        setSearchFocused(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const quickResults = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter((p) => {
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
      return hay.includes(q);
    }).slice(0, 5);
  }, [searchTerm]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    const q = searchTerm.trim();
    if (!q) {
      const heroEl = document.getElementById("tim-binh-thong-minh");
      if (heroEl) {
        heroEl.scrollIntoView({ behavior: "smooth" });
        return;
      }
      router.push("/danh-muc/tat-ca");
      return;
    }
    router.push(`/danh-muc/tat-ca?q=${encodeURIComponent(q)}`);
  };

  return (
    <div ref={headerRef} className="w-full">
      {/* 1. TOP UTILITY BAR (Dark Navy like TheBookland top bar) */}
      <div className="bg-navy text-slate-200">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] sm:px-6 lg:text-xs">
          <div className="hidden items-center gap-4 xl:flex">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-lime-400" />
              Giao &amp; lắp tận nơi Gia Lai - Kon Tum - Phú Yên
            </span>
            <span className="text-slate-600">·</span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-lime-400" />
              100% nhập khẩu chính ngạch Cửu Hội
            </span>
            <span className="text-slate-600">·</span>
            <span>Bảo hành 7–10 tháng đổi phồng</span>
            <span className="text-slate-600">·</span>
            <span>COD, chuyển khoản, đổi bình cũ</span>
          </div>

          <div className="flex items-center gap-2 text-[11px] xl:hidden">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-lime-400" />
            <span className="truncate font-medium">
              Chính hãng Cửu Hội · Giao lắp Gia Lai - Kon Tum - Phú Yên
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 sm:inline-flex">
              <a
                href={`tel:${AGENCY_CONFIG.hotlineTel}`}
                className="inline-flex items-center gap-1 font-semibold text-white transition hover:text-lime-400 tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-cta" />
                {AGENCY_CONFIG.hotlineDisplay}
              </a>
              <span className="text-slate-600">·</span>
              <a
                href={`tel:${AGENCY_CONFIG.secondaryHotlineTel}`}
                className="font-semibold text-slate-200 transition hover:text-lime-400 tabular-nums"
              >
                {AGENCY_CONFIG.secondaryHotlineDisplay}
              </a>
            </div>

            <Link
              href="/tra-cuu-don-hang"
              className="hidden items-center gap-1 text-slate-300 transition hover:text-white md:inline-flex"
            >
              <ClipboardList className="h-3.5 w-3.5 text-lime-400" />
              Tra cứu đơn hàng
            </Link>

            {/* Province Selector */}
            <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 ring-1 ring-white/15">
              <MapPin className="h-3.5 w-3.5 text-cta" />
              <label htmlFor="province-select" className="sr-only">
                Chọn khu vực giao lắp
              </label>
              <select
                id="province-select"
                value={province}
                onChange={(e) => setProvince(e.target.value as ProvinceKey)}
                className="cursor-pointer bg-transparent text-xs font-semibold text-white focus:outline-none"
              >
                <option value="gia-lai" className="text-slate-900">
                  Khu vực: Gia Lai
                </option>
                <option value="kon-tum" className="text-slate-900">
                  Khu vực: Kon Tum
                </option>
                <option value="phu-yen" className="text-slate-900">
                  Khu vực: Phú Yên
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN STICKY HEADER */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-navy p-1.5 shadow-sm ring-1 ring-slate-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/cuuhoi/logo-cuu-hoi.png"
                alt="Logo Ắc quy Cửu Hội"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-extrabold tracking-tight text-navy sm:text-base">
                  ẮC QUY CỬU HỘI
                </span>
                <span className="hidden rounded bg-lime-100 px-1.5 py-0.5 text-[10px] font-bold text-lime-800 sm:inline">
                  CHÍNH HÃNG
                </span>
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                Đại lý Gia Lai · Kon Tum · Phú Yên
              </div>
            </div>
          </Link>

          {/* Center Pill Search with "Tìm bình thông minh" */}
          <div className="relative hidden max-w-xl flex-1 lg:block">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center rounded-full border border-slate-200 bg-slate-50 p-1 pl-4 transition focus-within:border-[#0B3B70] focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100"
            >
              <Search className="mr-2.5 h-4 w-4 shrink-0 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm tên xe (Vespa, M133, Xmen), mã bình 6024AH, Pin Phylion..."
                className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="submit"
                className="ml-2 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0B3B70]"
              >
                <Sparkles className="h-3.5 w-3.5 text-lime-400" />
                Tìm bình thông minh
              </button>
            </form>

            {/* Instant Search Dropdown */}
            {searchFocused && quickResults.length > 0 && (
              <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
                <div className="border-b border-slate-100 bg-slate-50 px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Gợi ý nhanh từ Ắc quy Cửu Hội
                </div>
                <div className="divide-y divide-slate-100">
                  {quickResults.map((p) => (
                    <Link
                      key={p.id}
                      href={`/san-pham/${p.slug}`}
                      onClick={() => setSearchFocused(false)}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 transition hover:bg-slate-50"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-slate-900">
                          {p.name}
                        </div>
                        <div className="text-xs text-slate-500 tabular-nums">
                          {p.miniSpecTag} · {p.warrantyBadge}
                        </div>
                      </div>
                      <span className="shrink-0 text-xs font-extrabold text-cta tabular-nums">
                        {AGENCY_CONFIG.pricingMode === "show_price"
                          ? formatVnd(p.packPrice)
                          : "Liên hệ báo giá"}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2">
            <a
              href={AGENCY_CONFIG.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-[#0B3B70] transition hover:bg-[#0068FF] hover:text-white sm:inline-flex"
            >
              <MessageCircle className="h-4 w-4" />
              Nhắn Zalo
            </a>

            <button
              type="button"
              onClick={openCart}
              aria-label="Mở giỏ hàng"
              className="relative inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-900 shadow-sm transition hover:border-navy hover:bg-slate-50"
            >
              <ShoppingBag className="h-4 w-4 text-navy" />
              <span className="hidden sm:inline">Giỏ hàng</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-cta px-1.5 text-[11px] font-extrabold text-white tabular-nums">
                {totals.itemCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Mở menu điều hướng"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="border-t border-slate-100 px-4 py-2 lg:hidden">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center rounded-full border border-slate-200 bg-slate-50 p-1 pl-3.5"
          >
            <Search className="mr-2 h-4 w-4 shrink-0 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm tên xe, mã bình 6024AH, Phylion..."
              className="w-full bg-transparent text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="ml-1.5 inline-flex shrink-0 items-center gap-1 rounded-full bg-navy px-3 py-1.5 text-[11px] font-bold text-white"
            >
              <Sparkles className="h-3 w-3 text-lime-400" />
              Tìm bình
            </button>
          </form>
        </div>
      </header>

      {/* 3. MEGA MENU ROW (Desktop) */}
      <nav
        aria-label="Danh mục chính"
        className="relative hidden border-b border-slate-200 bg-white lg:block"
        onMouseLeave={() => setActiveMega(null)}
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-2">
          <div className="flex items-center gap-1">
            {/* Mega 1: Passion */}
            <button
              type="button"
              onMouseEnter={() => setActiveMega("passion")}
              onClick={() =>
                setActiveMega((v) => (v === "passion" ? null : "passion"))
              }
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                activeMega === "passion"
                  ? "bg-lime-100 text-lime-900"
                  : "text-slate-700 hover:bg-slate-100 hover:text-navy"
              }`}
            >
              Ắc quy Passion
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {/* Mega 2: Pin Lithium Phylion */}
            <button
              type="button"
              onMouseEnter={() => setActiveMega("phylion")}
              onClick={() =>
                setActiveMega((v) => (v === "phylion" ? null : "phylion"))
              }
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                activeMega === "phylion"
                  ? "bg-blue-50 text-[#0B3B70]"
                  : "text-slate-700 hover:bg-slate-100 hover:text-navy"
              }`}
            >
              Pin Lithium Phylion (PSG)
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {/* Mega 3: Zman */}
            <button
              type="button"
              onMouseEnter={() => setActiveMega("zman")}
              onClick={() =>
                setActiveMega((v) => (v === "zman" ? null : "zman"))
              }
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                activeMega === "zman"
                  ? "bg-slate-100 text-navy"
                  : "text-slate-700 hover:bg-slate-100 hover:text-navy"
              }`}
            >
              Ắc quy Zman
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {/* Mega 4: Chọn theo loại xe điện */}
            <button
              type="button"
              onMouseEnter={() => setActiveMega("vehicle")}
              onClick={() =>
                setActiveMega((v) => (v === "vehicle" ? null : "vehicle"))
              }
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                activeMega === "vehicle"
                  ? "bg-slate-100 text-navy"
                  : "text-slate-700 hover:bg-slate-100 hover:text-navy"
              }`}
            >
              Chọn theo loại xe điện
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {/* Direct Link: Cẩm nang */}
            <Link
              href="/cam-nang"
              onMouseEnter={() => setActiveMega(null)}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-navy"
            >
              <BookOpen className="h-3.5 w-3.5 text-slate-400" />
              Cẩm nang ắc quy
            </Link>
          </div>

          {/* Highlight Pill: Báo giá sỉ Đại lý / Thợ */}
          <Link
            href="/bao-gia-si"
            onMouseEnter={() => setActiveMega(null)}
            className="inline-flex items-center gap-1.5 rounded-full bg-cta px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-cta-hover"
          >
            <Building2 className="h-3.5 w-3.5" />
            Báo giá sỉ Đại lý / Thợ
          </Link>
        </div>

        {/* Mega Menu Dropdown Panels */}
        {activeMega && (
          <div className="absolute left-0 right-0 top-full z-40 border-b border-slate-200 bg-white shadow-xl">
            <div className="mx-auto max-w-[1280px] px-6 py-6">
              {activeMega === "passion" && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-4 space-y-3">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-cta">
                      Theo dòng xe sử dụng
                    </div>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <Link
                          href="/danh-muc/xe-dap-dien-48v"
                          onClick={() => setActiveMega(null)}
                          className="flex items-center justify-between rounded-lg p-2 font-medium text-slate-700 hover:bg-slate-50 hover:text-navy"
                        >
                          <span>Xe đạp điện 48V (4 bình nhỏ 14Ah)</span>
                          <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/danh-muc/xe-may-dien-48v"
                          onClick={() => setActiveMega(null)}
                          className="flex items-center justify-between rounded-lg p-2 font-medium text-slate-700 hover:bg-slate-50 hover:text-navy"
                        >
                          <span>Xe máy điện 48V (4 bình 22.3Ah)</span>
                          <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/danh-muc/xe-may-dien-60v"
                          onClick={() => setActiveMega(null)}
                          className="flex items-center justify-between rounded-lg p-2 font-medium text-slate-700 hover:bg-slate-50 hover:text-navy"
                        >
                          <span>Xe máy điện 60V (5 bình 24Ah / 36.2Ah)</span>
                          <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-4 space-y-3">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-cta">
                      Phân dòng Passion chính hãng
                    </div>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <Link
                          href="/danh-muc/passion-black-gold"
                          onClick={() => setActiveMega(null)}
                          className="block rounded-lg border border-slate-100 p-2.5 hover:border-lime-300 hover:bg-lime-50/50"
                        >
                          <div className="font-bold text-slate-900">
                            Passion Black Gold (4814AH · 4822.3AH)
                          </div>
                          <div className="text-xs text-slate-500">
                            Chì nguyên chất 100%, BH 13T lỗi NSX / 7T phồng
                          </div>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/danh-muc/passion-graphene-king"
                          onClick={() => setActiveMega(null)}
                          className="block rounded-lg border border-slate-100 p-2.5 hover:border-lime-300 hover:bg-lime-50/50"
                        >
                          <div className="font-bold text-slate-900">
                            Passion Graphene King (6024AH · 6036.2AH)
                          </div>
                          <div className="text-xs text-slate-500">
                            Công nghệ Graphene đi xa leo dốc, BH tới 20T / phồng 10T
                          </div>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-4 rounded-xl border border-lime-200 bg-lime-50/60 p-4">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-lime-800">
                      Khuyên dùng cho Tây Nguyên
                    </div>
                    <div className="mt-1.5 text-base font-extrabold text-slate-900">
                      Passion Graphene King 6024AH
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Vỏ đen vân nổi tản nhiệt, nặng chuẩn 7.0kg/bình, 700–800 chu kỳ sạc xả. Hỗ trợ thu bình cũ đổi mới &amp; chiết khấu sỉ cửa hàng.
                    </p>
                    <div className="mt-3 flex items-center gap-3">
                      <Link
                        href="/san-pham/ac-quy-passion-graphene-king-6024ah"
                        onClick={() => setActiveMega(null)}
                        className="inline-flex items-center gap-1 rounded-full bg-navy px-3.5 py-1.5 text-xs font-bold text-white hover:bg-cta"
                      >
                        Xem chi tiết
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/danh-muc/ac-quy-passion"
                        onClick={() => setActiveMega(null)}
                        className="text-xs font-bold text-cta hover:underline"
                      >
                        Xem tất cả Passion →
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {activeMega === "phylion" && (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-4 space-y-3">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-cta">
                      Theo điện áp &amp; dung lượng
                    </div>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <Link
                          href="/san-pham/pin-lithium-phylion-4812d"
                          onClick={() => setActiveMega(null)}
                          className="flex items-center justify-between rounded-lg p-2 font-medium text-slate-700 hover:bg-slate-50 hover:text-navy"
                        >
                          <span>Pin Phylion 48V - 12Ah (4812-D / 4812-E · 4.7kg)</span>
                          <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/san-pham/pin-lithium-phylion-4824"
                          onClick={() => setActiveMega(null)}
                          className="flex items-center justify-between rounded-lg p-2 font-medium text-slate-700 hover:bg-slate-50 hover:text-navy"
                        >
                          <span>Pin Phylion 48V - 24Ah (4824-G4 · 9.4kg)</span>
                          <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/san-pham/pin-lithium-phylion-7224"
                          onClick={() => setActiveMega(null)}
                          className="flex items-center justify-between rounded-lg p-2 font-medium text-slate-700 hover:bg-slate-50 hover:text-navy"
                        >
                          <span>Pin Phylion 72V - 24Ah (7224 · 13.6kg · 50A)</span>
                          <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-4 space-y-3">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-cta">
                      Ưu điểm nhẹ xe &amp; BMS thông minh
                    </div>
                    <ul className="space-y-2 text-xs text-slate-600">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-600" />
                        <span>Nhẹ hơn 65% so với ắc quy axit-chì, dễ tháo xách tay lên nhà sạc.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-600" />
                        <span>Mạch BMS chuẩn Phylion tự ngắt quá sạc, quá nhiệt, chống cháy nổ.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-600" />
                        <span>Chứng nhận Cục Đăng Kiểm VN, tuổi thọ 1.200 – 2.000+ chu kỳ.</span>
                      </li>
                    </ul>
                  </div>

                  <div className="col-span-4 rounded-xl border border-blue-200 bg-blue-50/60 p-4">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#0B3B70]">
                      Đổi ắc quy chì lên Pin Lithium
                    </div>
                    <div className="mt-1.5 text-base font-extrabold text-slate-900">
                      Thu bình cũ đổi mới giá tốt
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      Kỹ thuật viên hỗ trợ đo hộc bình và đấu nối bộ sạc chuẩn Lithium tận nơi tại Pleiku, Kon Tum, Tuy Hòa.
                    </p>
                    <Link
                      href="/danh-muc/pin-lithium-phylion"
                      onClick={() => setActiveMega(null)}
                      className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#0B3B70] px-4 py-1.5 text-xs font-bold text-white hover:bg-navy"
                    >
                      Xem tất cả Pin Phylion →
                    </Link>
                  </div>
                </div>
              )}

              {activeMega === "zman" && (
                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-8">
                    <div className="mb-3 text-xs font-extrabold uppercase tracking-wider text-cta">
                      Các mã Ắc quy Zman chính hãng Cửu Hội
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {PRODUCTS.filter((p) => p.brand === "zman").map((p) => (
                        <Link
                          key={p.id}
                          href={`/san-pham/${p.slug}`}
                          onClick={() => setActiveMega(null)}
                          className="rounded-xl border border-slate-200 p-3 transition hover:border-[#0B3B70] hover:bg-slate-50"
                        >
                          <div className="text-sm font-bold text-slate-900">
                            {p.shortName}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
                            {p.miniSpecTag} · {p.vehicleLabel}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="col-span-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-navy">
                      Phân phối chính thức bởi Cửu Hội
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      Ắc quy Zman có đủ giải công suất từ 12Ah, 20Ah (xe đạp/máy điện) đến 32Ah, 39Ah và 46Ah–80Ah cho xe tải nhẹ, xe điện du lịch &amp; UPS.
                    </p>
                    <Link
                      href="/danh-muc/ac-quy-zman"
                      onClick={() => setActiveMega(null)}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-cta hover:underline"
                    >
                      Xem tất cả Ắc quy Zman →
                    </Link>
                  </div>
                </div>
              )}

              {activeMega === "vehicle" && (
                <div className="grid grid-cols-5 gap-3">
                  {[
                    {
                      slug: "xe-dap-dien-48v",
                      title: "Xe đạp điện 4 bình (48V)",
                      desc: "M133, Nijia, Cap-A, Asama, Yamaha (12Ah – 14Ah)",
                    },
                    {
                      slug: "xe-may-dien-48v",
                      title: "Xe máy điện 4 bình (48V)",
                      desc: "133S, Milan, xe máy điện 4 bình lớn (20Ah – 22.3Ah)",
                    },
                    {
                      slug: "xe-may-dien-60v",
                      title: "Xe máy điện 5 bình (60V)",
                      desc: "Vespa, Xmen, Dibao, Yadea, Gogo (24Ah – 36.2Ah)",
                    },
                    {
                      slug: "xe-may-dien-72v",
                      title: "Xe máy điện 6 bình (72V)",
                      desc: "Xe công suất lớn, leo dốc khỏe (Pin Phylion 7224 / 7625)",
                    },
                    {
                      slug: "nang-cap-pin-lithium",
                      title: "Nâng cấp Pin Lithium",
                      desc: "Giảm 65% trọng lượng xe, tích hợp BMS siêu bền",
                    },
                  ].map((item) => (
                    <Link
                      key={item.slug}
                      href={`/danh-muc/${item.slug}`}
                      onClick={() => setActiveMega(null)}
                      className="group rounded-xl border border-slate-200 p-3.5 transition hover:border-cta hover:bg-orange-50/40"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy/5 text-[#0B3B70] group-hover:bg-cta group-hover:text-white">
                        {item.slug === "nang-cap-pin-lithium" ? (
                          <Zap className="h-4 w-4" />
                        ) : (
                          <BatteryCharging className="h-4 w-4" />
                        )}
                      </div>
                      <div className="mt-2.5 text-sm font-bold text-slate-900">
                        {item.title}
                      </div>
                      <div className="mt-1 text-xs leading-relaxed text-slate-500">
                        {item.desc}
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
          <div className="space-y-2">
            {[
              { href: "/danh-muc/ac-quy-passion", label: "Ắc quy Passion (Black Gold & Graphene King)" },
              { href: "/danh-muc/pin-lithium-phylion", label: "Pin Lithium Phylion (PSG · BMS)" },
              { href: "/danh-muc/ac-quy-zman", label: "Ắc quy Zman chính hãng" },
              { href: "/danh-muc/xe-dap-dien-48v", label: "Chọn bình Xe đạp điện 4 bình (48V)" },
              { href: "/danh-muc/xe-may-dien-60v", label: "Chọn bình Xe máy điện 5 bình (60V)" },
              { href: "/danh-muc/nang-cap-pin-lithium", label: "Nâng cấp Pin Lithium nhẹ xe" },
              { href: "/cam-nang", label: "Cẩm nang ắc quy xe điện" },
              { href: "/tra-cuu-don-hang", label: "Tra cứu đơn hàng" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-800"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            ))}

            <div className="grid grid-cols-2 gap-2 pt-2">
              <Link
                href="/bao-gia-si"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-1.5 rounded-full bg-cta px-4 py-2.5 text-xs font-bold text-white"
              >
                <Building2 className="h-3.5 w-3.5" />
                Báo giá sỉ
              </Link>
              <a
                href={AGENCY_CONFIG.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-full bg-[#0068FF] px-4 py-2.5 text-xs font-bold text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Nhắn Zalo
              </a>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-lime-50 px-3.5 py-2.5 text-xs font-medium text-lime-900">
              <span className="inline-flex items-center gap-1.5">
                <RefreshCw className="h-3.5 w-3.5 text-lime-700" />
                Thu bình cũ đổi mới tận nơi 3 tỉnh
              </span>
              <a
                href={`tel:${AGENCY_CONFIG.hotlineTel}`}
                className="font-bold underline tabular-nums"
              >
                {AGENCY_CONFIG.hotlineDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
