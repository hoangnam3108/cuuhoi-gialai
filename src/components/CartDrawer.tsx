"use client";

import React from "react";
import Link from "next/link";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  RefreshCw,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { AGENCY_CONFIG, getBranchById } from "@/config/agency";
import { formatVnd } from "@/lib/format";
import { ProductImage } from "./ProductImage";

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    closeCart,
    updateQuantity,
    toggleItemTradeIn,
    removeFromCart,
    totals,
    province,
  } = useStore();

  const branch = getBranchById(province);
  const showPrice = AGENCY_CONFIG.pricingMode === "show_price";

  if (!cartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng Ắc quy Cửu Hội"
    >
      <div
        className="fixed inset-0"
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-navy text-white">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Giỏ hàng của bạn ({totals.itemCount})
              </h2>
              <p className="flex items-center gap-1 text-xs text-slate-500">
                <MapPin className="h-3 w-3 text-cta" />
                Giao lắp khu vực: <strong className="text-slate-700">{branch.province}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Đóng giỏ hàng"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Chưa có sản phẩm trong giỏ
              </h3>
              <p className="mt-1 max-w-xs text-sm text-slate-500">
                Chọn bộ Ắc quy Passion, Zman hoặc Pin Lithium Phylion phù hợp với xe điện của bạn.
              </p>
              <Link
                href="/danh-muc/tat-ca"
                onClick={closeCart}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0B3B70]"
              >
                Xem danh mục sản phẩm
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                >
                  <div className="flex gap-3">
                    <Link
                      href={`/san-pham/${item.product.slug}`}
                      onClick={closeCart}
                      className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-white"
                    >
                      <ProductImage
                        src={item.product.images[0]}
                        alt={item.product.name}
                        modelCode={item.product.modelCode}
                        aspectClass="aspect-square"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/san-pham/${item.product.slug}`}
                          onClick={closeCart}
                          className="line-clamp-2 text-sm font-bold text-slate-900 hover:text-[#0B3B70]"
                        >
                          {item.product.shortName}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          aria-label={`Xóa ${item.product.shortName}`}
                          className="text-slate-400 transition hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-0.5 text-xs font-medium text-slate-500">
                        Quy cách:{" "}
                        <span className="text-slate-700">
                          {item.purchaseMode === "pack"
                            ? item.product.packLabel
                            : "Mua lẻ 1 bình"}
                        </span>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-full border border-slate-200 bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            aria-label="Giảm số lượng"
                            className="flex h-7 w-7 items-center justify-center text-slate-600 hover:text-slate-900"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            aria-label="Tăng số lượng"
                            className="flex h-7 w-7 items-center justify-center text-slate-600 hover:text-slate-900"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          {showPrice ? (
                            <>
                              <div className="text-sm font-extrabold text-cta tabular-nums">
                                {formatVnd(item.lineTotal)}
                              </div>
                              {item.tradeIn && (
                                <div className="text-[11px] font-semibold text-lime-700 tabular-nums">
                                  Đã trừ -{formatVnd(item.lineTradeIn)} bình cũ
                                </div>
                              )}
                            </>
                          ) : (
                            <>
                              <div className="text-xs font-extrabold text-cta">
                                Báo giá theo thời điểm
                              </div>
                              {item.tradeIn && (
                                <div className="text-[11px] font-semibold text-lime-700">
                                  Kèm đổi bình cũ
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Trade-in Toggle inside Cart */}
                  <div className="mt-3 flex items-center justify-between border-t border-slate-200/80 pt-2.5">
                    <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
                      <input
                        type="checkbox"
                        checked={item.tradeIn}
                        onChange={() => toggleItemTradeIn(item.key)}
                        className="h-4 w-4 rounded border-slate-300 text-lime-600 focus:ring-lime-500"
                      />
                      <RefreshCw className="h-3.5 w-3.5 text-lime-600" />
                      <span>
                        {showPrice
                          ? `Có bình cũ đổi lại (-${formatVnd(item.tradeInAmountPerItem)}/${
                              item.purchaseMode === "pack" ? "bộ" : "bình"
                            })`
                          : "Có bình cũ đổi lại (khấu trừ theo giá thu cũ)"}
                      </span>
                    </label>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && (
          <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
            {showPrice ? (
              <div className="space-y-1.5 text-sm">
                <div className="flex items-center justify-between text-slate-600">
                  <span>Tạm tính</span>
                  <span className="font-semibold tabular-nums">
                    {formatVnd(totals.subtotal)}
                  </span>
                </div>
                {totals.tradeInTotal > 0 && (
                  <div className="flex items-center justify-between text-lime-700">
                    <span>Trừ thu hồi bình cũ</span>
                    <span className="font-bold tabular-nums">
                      -{formatVnd(totals.tradeInTotal)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-base font-extrabold text-slate-900">
                  <span>Tổng thanh toán</span>
                  <span className="text-cta tabular-nums">
                    {formatVnd(totals.grandTotal)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-1 text-xs text-slate-600">
                <div className="flex items-center justify-between text-sm font-extrabold text-slate-900">
                  <span>Tổng số lượng đã chọn</span>
                  <span className="text-cta tabular-nums">
                    {totals.itemCount} bộ/sản phẩm
                  </span>
                </div>
                <p>
                  Báo giá sỉ/lẻ sẽ được đại lý {branch.province} xác nhận trực tiếp theo thời điểm qua SĐT / Zalo.
                </p>
              </div>
            )}

            <div className="mt-4 grid grid-cols-1 gap-2">
              <Link
                href="/dat-hang"
                onClick={closeCart}
                className="flex items-center justify-center gap-2 rounded-full bg-cta px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-cta-hover"
              >
                {showPrice
                  ? "Tiến hành đặt hàng / Lắp tận nơi"
                  : "Gửi yêu cầu báo giá & Đặt hàng"}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={closeCart}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                Tiếp tục xem sản phẩm
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
