"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  RefreshCw,
  ShoppingBag,
  MessageCircle,
  Truck,
  CheckCircle2,
  Award,
  Phone,
  AlertCircle,
} from "lucide-react";
import { Product } from "@/data/products";
import { AGENCY_CONFIG, buildZaloOrderLink, getBranchById } from "@/config/agency";
import { calcDiscountPercent, formatVnd } from "@/lib/format";
import { PurchaseMode, useStore } from "@/context/StoreContext";
import { ProductImage } from "./ProductImage";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, province } = useStore();
  const branch = getBranchById(province);

  const [selectedImage, setSelectedImage] = useState(0);
  const [purchaseMode, setPurchaseMode] = useState<PurchaseMode>("pack");
  const [quantity, setQuantity] = useState(1);
  const [hasTradeIn, setHasTradeIn] = useState(false);

  const isLithium = product.categoryType === "lithium";
  const effectiveMode: PurchaseMode = isLithium ? "pack" : purchaseMode;

  const baseUnitPrice =
    effectiveMode === "pack" ? product.packPrice : product.unitPrice;
  const originalUnitPrice =
    effectiveMode === "pack"
      ? product.packOriginalPrice
      : product.unitOriginalPrice;
  const tradeInPerItem =
    effectiveMode === "pack" ? product.tradeInPerPack : product.tradeInPerUnit;

  const discountPct = calcDiscountPercent(baseUnitPrice, originalUnitPrice);
  const subtotal = baseUnitPrice * quantity;
  const tradeInDeduction = hasTradeIn ? tradeInPerItem * quantity : 0;
  const finalTotal = Math.max(0, subtotal - tradeInDeduction);

  const zaloMessage = `Xin chào Đại lý Cửu Hội ${branch.province}, tôi cần tư vấn/đặt mua: ${product.name} (${
    effectiveMode === "pack" ? product.packLabel : "Mua lẻ 1 bình"
  }) x ${quantity}${hasTradeIn ? " — Có bình cũ đổi lại" : ""}.`;

  const handleBuyNow = () => {
    addToCart(product.id, effectiveMode, quantity, hasTradeIn);
    router.push("/dat-hang");
  };

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* LEFT: Photo Gallery */}
      <div className="lg:col-span-5">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <ProductImage
            src={product.images[selectedImage] || product.images[0]}
            alt={product.name}
            modelCode={product.modelCode}
            specBadge={product.miniSpecTag}
            brandLabel={product.brandLabel}
            aspectClass="aspect-square"
          />
        </div>

        {product.images.length > 1 && (
          <div className="mt-3 grid grid-cols-4 gap-2.5">
            {product.images.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => setSelectedImage(idx)}
                className={`overflow-hidden rounded-xl border bg-white p-1 transition ${
                  selectedImage === idx
                    ? "border-[#0B3B70] ring-2 ring-blue-100"
                    : "border-slate-200 hover:border-slate-400"
                }`}
              >
                <ProductImage
                  src={img}
                  alt={`${product.shortName} ảnh ${idx + 1}`}
                  modelCode={product.modelCode}
                  aspectClass="aspect-square"
                />
              </button>
            ))}
          </div>
        )}

        {/* Warranty & Certification Box */}
        <div className="mt-5 rounded-2xl border border-lime-200 bg-lime-50/70 p-4">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-lime-900">
            <Award className="h-4 w-4 text-passion" />
            Chính sách bảo hành chính hãng Cửu Hội
          </div>
          <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-passion" />
              <span>
                <strong>Lỗi nhà sản xuất:</strong> {product.warrantyDefect}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-passion" />
              <span>
                <strong>Bảo hành phồng bình:</strong> {product.warrantySwelling}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0B3B70]" />
              <span>
                Đổi bảo hành trực tiếp tại 3 đại lý Gia Lai, Kon Tum, Phú Yên.
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* RIGHT: Purchase Options, Trade-in Calculator & Actions */}
      <div className="lg:col-span-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-navy px-3 py-1 text-[11px] font-bold text-white">
            <ShieldCheck className="h-3.5 w-3.5 text-lime-400" />
            100% Chính hãng Cửu Hội
          </span>
          <span className="rounded-full bg-lime-100 px-3 py-1 text-[11px] font-bold text-lime-800">
            {product.warrantyBadge}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-700 tabular-nums">
            Mã: {product.modelCode}
          </span>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-navy sm:text-3xl">
          {product.name}
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {product.summary}
        </p>

        {/* Price Box */}
        <div className="mt-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
          {AGENCY_CONFIG.pricingMode === "show_price" ? (
            <div>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-extrabold text-cta tabular-nums">
                  {formatVnd(finalTotal)}
                </span>
                <span className="text-base text-slate-400 line-through tabular-nums">
                  {formatVnd(originalUnitPrice * quantity)}
                </span>
                {discountPct > 0 && (
                  <span className="rounded-md bg-orange-100 px-2 py-0.5 text-xs font-extrabold text-cta tabular-nums">
                    Tiết kiệm -{discountPct}%
                  </span>
                )}
              </div>
              {hasTradeIn && (
                <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-lime-100 px-3 py-1 text-xs font-bold text-lime-800 tabular-nums">
                  <RefreshCw className="h-3.5 w-3.5" />
                  Đã trừ trực tiếp -{formatVnd(tradeInDeduction)} thu hồi bình cũ
                </div>
              )}
              {product.pricePendingUpdate && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                  <AlertCircle className="h-3.5 w-3.5 text-amber-500" />
                  Giá Zman tham khảo đại lý — nhắn Zalo để nhận báo giá cập nhật theo ngày &amp; giá sỉ thợ.
                </p>
              )}
            </div>
          ) : (
            <div>
              <div className="text-2xl font-extrabold text-cta">
                Liên hệ báo giá theo thời điểm
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Tổng đại lý phân phối cho cửa hàng &amp; tiệm sửa xe tại Gia Lai, Kon Tum, Phú Yên — nhắn Zalo hoặc chọn số lượng gửi yêu cầu để nhận báo giá trực tiếp từ đại lý {branch.province}.
              </p>
              {hasTradeIn && (
                <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-lime-100 px-3 py-1 text-xs font-bold text-lime-800">
                  <RefreshCw className="h-3.5 w-3.5" />
                  Đã chọn kèm thu hồi bình cũ đổi mới
                </div>
              )}
            </div>
          )}

          {/* Option Selector: Pack vs Unit (for Lead-acid) */}
          {!isLithium && (
            <div className="mt-5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
                Chọn quy cách đặt
              </div>
              <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPurchaseMode("pack")}
                  className={`rounded-xl border p-3.5 text-left transition ${
                    effectiveMode === "pack"
                      ? "border-[#0B3B70] bg-blue-50/70 ring-2 ring-blue-100"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-navy">
                      Trọn bộ ({product.packCount} bình)
                    </span>
                    <span className="rounded bg-cta px-1.5 py-0.5 text-[10px] font-bold text-white">
                      Khuyên dùng
                    </span>
                  </div>
                  {AGENCY_CONFIG.pricingMode === "show_price" ? (
                    <div className="mt-1 text-xs font-bold text-cta tabular-nums">
                      {formatVnd(product.packPrice)} · Đổi bình cũ trừ{" "}
                      {formatVnd(product.tradeInPerPack)}
                    </div>
                  ) : (
                    <div className="mt-1 text-xs font-bold text-cta">
                      Báo giá theo bộ · Có chiết khấu sỉ
                    </div>
                  )}
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    Đồng bộ điện áp toàn bộ xe, bảo hành trọn vẹn
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPurchaseMode("unit")}
                  className={`rounded-xl border p-3.5 text-left transition ${
                    effectiveMode === "unit"
                      ? "border-[#0B3B70] bg-blue-50/70 ring-2 ring-blue-100"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="text-sm font-extrabold text-navy">
                    Đặt lẻ theo bình (12V)
                  </div>
                  {AGENCY_CONFIG.pricingMode === "show_price" ? (
                    <div className="mt-1 text-xs font-bold text-slate-700 tabular-nums">
                      {formatVnd(product.unitPrice)}/bình · Đổi cũ trừ{" "}
                      {formatVnd(product.tradeInPerUnit)}
                    </div>
                  ) : (
                    <div className="mt-1 text-xs font-bold text-slate-700">
                      Báo giá theo số lượng bình
                    </div>
                  )}
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    Phù hợp thay lẻ 1 bình hoặc khách đặt số lượng tùy chọn
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Trade-in Switch ("Có bình cũ đổi lại") */}
          <div className="mt-4 rounded-xl border border-lime-300/80 bg-white p-3.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lime-100 text-lime-700">
                  <RefreshCw className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-slate-900">
                    Có bình cũ đổi lại
                  </div>
                  <div className="text-xs text-slate-600 tabular-nums">
                    {AGENCY_CONFIG.pricingMode === "show_price" ? (
                      <>
                        Thu hồi bình cũ tại nhà — trừ ngay{" "}
                        <strong className="text-lime-700">
                          -{formatVnd(tradeInPerItem * quantity)}
                        </strong>{" "}
                        vào tổng đơn hàng
                      </>
                    ) : (
                      "Hỗ trợ thu hồi bình cũ đổi mới — khấu trừ trực tiếp theo giá thu hồi thời điểm"
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={hasTradeIn}
                aria-label="Có bình cũ đổi lại"
                onClick={() => setHasTradeIn((v) => !v)}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                  hasTradeIn ? "bg-passion" : "bg-slate-300"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                    hasTradeIn ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Quantity & Action Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-slate-300 bg-white px-1 py-1">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full text-base font-bold text-slate-700 hover:bg-slate-100"
              >
                -
              </button>
              <span className="w-10 text-center text-sm font-extrabold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-base font-bold text-slate-700 hover:bg-slate-100"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-cta px-6 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-cta-hover"
            >
              Đặt lắp ngay ({branch.province})
            </button>

            <button
              type="button"
              onClick={() =>
                addToCart(product.id, effectiveMode, quantity, hasTradeIn)
              }
              className="inline-flex items-center justify-center gap-2 rounded-full border border-navy bg-navy px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0B3B70]"
            >
              <ShoppingBag className="h-4 w-4" />
              Thêm giỏ
            </button>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <a
              href={buildZaloOrderLink(zaloMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold text-[#0068FF] transition hover:bg-[#0068FF] hover:text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Nhắn Zalo hỏi lắp cho xe của bạn
            </a>
            <a
              href={`tel:${branch.phoneTel}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 tabular-nums"
            >
              <Phone className="h-4 w-4 text-cta" />
              Gọi đại lý {branch.province}: {branch.phone}
            </a>
          </div>

          <div className="mt-3 flex items-center gap-2 text-xs text-slate-600">
            <Truck className="h-4 w-4 shrink-0 text-passion" />
            <span>{branch.installTime}</span>
          </div>
        </div>

        {/* Highlights & Compatible Vehicles */}
        <div className="mt-6 space-y-5">
          <div>
            <h2 className="text-base font-extrabold text-navy">
              Điểm nổi bật kỹ thuật
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-passion" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-base font-extrabold text-navy">
              Các dòng xe điện tương thích
            </h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.compatibleVehicles.map((v) => (
                <span
                  key={v}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>

          {/* Specifications Table */}
          <div>
            <h2 className="text-base font-extrabold text-navy">
              Bảng thông số kỹ thuật chuẩn
            </h2>
            <div className="mt-2.5 overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-slate-200">
                  {product.specs.map((spec, idx) => (
                    <tr
                      key={spec.label}
                      className={idx % 2 === 0 ? "bg-slate-50/80" : "bg-white"}
                    >
                      <th className="w-2/5 px-4 py-2.5 text-xs font-bold text-slate-600">
                        {spec.label}
                      </th>
                      <td className="px-4 py-2.5 text-xs font-semibold text-slate-900 tabular-nums sm:text-sm">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border border-orange-200 bg-orange-50/60 p-4 text-xs text-slate-700">
            Bạn là chủ cửa hàng xe điện hoặc tiệm sửa xe tại Gia Lai, Kon Tum, Phú Yên?{" "}
            <Link href="/bao-gia-si" className="font-extrabold text-cta underline">
              Đăng ký nhận bảng giá sỉ mã {product.modelCode} ngay →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
