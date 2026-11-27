"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  QrCode,
  Truck,
  Building2,
  User,
  RefreshCw,
  ShoppingBag,
  Copy,
  Check,
  Plus,
} from "lucide-react";
import {
  AGENCY_CONFIG,
  ProvinceKey,
  buildZaloOrderLink,
  getBranchById,
} from "@/config/agency";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/products";
import { formatVnd } from "@/lib/format";
import { ProductImage } from "@/components/ProductImage";
import { VietQrCard } from "@/components/VietQrCard";

interface CompletedOrderState {
  orderCode: string;
  customerType: "retail" | "wholesale";
  province: ProvinceKey;
  fullName: string;
  phone: string;
  address: string;
  vehicleModel: string;
  paymentMethod: "cod" | "vietqr";
  grandTotal: number;
  zaloMessage: string;
}

export default function CheckoutPage() {
  const {
    cart,
    totals,
    province,
    setProvince,
    addToCart,
    toggleItemTradeIn,
    clearCart,
    saveOrder,
  } = useStore();

  const [customerType, setCustomerType] = useState<"retail" | "wholesale">("retail");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [vehicleModel, setVehicleModel] = useState("");
  const [shopName, setShopName] = useState("");
  const [estimatedQuantity, setEstimatedQuantity] = useState("5 – 10 bộ");
  const [note, setNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "vietqr">("cod");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState<CompletedOrderState | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  const branch = getBranchById(province);
  const showPrice = AGENCY_CONFIG.pricingMode === "show_price";
  const previewTransferNote = `CUUHOI ${phone || "DATBINH"}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!fullName.trim() || !phone.trim()) {
      setError("Vui lòng nhập đầy đủ Họ tên và Số điện thoại nhận đơn.");
      return;
    }

    if (customerType === "retail" && !address.trim()) {
      setError("Vui lòng nhập địa chỉ giao & lắp đặt tận nơi.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        customerType,
        province: branch.province,
        fullName: fullName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        vehicleModel: vehicleModel.trim(),
        shopName: customerType === "wholesale" ? shopName.trim() : "",
        estimatedQuantity: customerType === "wholesale" ? estimatedQuantity : "",
        note: note.trim(),
        paymentMethod,
        subtotal: showPrice ? totals.subtotal : 0,
        tradeInTotal: showPrice ? totals.tradeInTotal : 0,
        grandTotal: showPrice ? totals.grandTotal : 0,
        items: cart.map((i) => ({
          productId: i.productId,
          name: i.product.shortName,
          modelCode: i.product.modelCode,
          purchaseMode: i.purchaseMode,
          quantity: i.quantity,
          tradeIn: i.tradeIn,
          lineTotal: showPrice ? i.lineTotal : 0,
        })),
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Không thể gửi đơn hàng, vui lòng thử lại.");
      }

      const orderCode: string = data.orderCode;
      const itemLines =
        cart.length > 0
          ? cart
              .map(
                (i) =>
                  `- ${i.product.shortName} (${
                    i.purchaseMode === "pack" ? i.product.packLabel : "Lẻ 1 bình"
                  }) x${i.quantity}${i.tradeIn ? " [Đổi bình cũ]" : ""}${
                    showPrice ? `: ${formatVnd(i.lineTotal)}` : ""
                  }`
              )
              .join("\n")
          : "- Chưa chọn mã cụ thể (nhờ đại lý tư vấn & báo giá theo nhu cầu)";

      const zaloMessage = [
        `ĐƠN HÀNG / YÊU CẦU BÁO GIÁ #${orderCode}`,
        `Đối tượng: ${
          customerType === "wholesale"
            ? `Đại lý / Tiệm sửa xe (${shopName || "Khách sỉ"} · SL: ${estimatedQuantity})`
            : "Khách lẻ"
        }`,
        `Khu vực: ${branch.province}`,
        `Khách hàng: ${fullName.trim()} — SĐT: ${phone.trim()}`,
        address.trim() ? `Địa chỉ: ${address.trim()}` : null,
        vehicleModel.trim() ? `Dòng xe: ${vehicleModel.trim()}` : null,
        `Sản phẩm:\n${itemLines}`,
        showPrice && totals.tradeInTotal > 0
          ? `Đã trừ bình cũ: -${formatVnd(totals.tradeInTotal)}`
          : null,
        showPrice && totals.grandTotal > 0
          ? `Tổng dự kiến: ${formatVnd(totals.grandTotal)}`
          : "Giá: Báo giá theo thời điểm",
        `Thanh toán: ${
          paymentMethod === "vietqr" ? "Chuyển khoản VietQR" : "COD kiểm tra hàng"
        }`,
        note.trim() ? `Ghi chú: ${note.trim()}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      saveOrder({
        orderCode,
        createdAt: data.createdAt || new Date().toISOString(),
        customerType,
        province,
        fullName: fullName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        vehicleModel: vehicleModel.trim(),
        paymentMethod,
        subtotal: showPrice ? totals.subtotal : 0,
        tradeInTotal: showPrice ? totals.tradeInTotal : 0,
        grandTotal: showPrice ? totals.grandTotal : 0,
        status: data.status || "Đã tiếp nhận",
        items: cart.map((i) => ({
          name: i.product.shortName,
          modelCode: i.product.modelCode,
          purchaseMode: i.purchaseMode,
          quantity: i.quantity,
          tradeIn: i.tradeIn,
          lineTotal: showPrice ? i.lineTotal : 0,
        })),
      });

      setCompleted({
        orderCode,
        customerType,
        province,
        fullName: fullName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        vehicleModel: vehicleModel.trim(),
        paymentMethod,
        grandTotal: showPrice ? totals.grandTotal : 0,
        zaloMessage,
      });

      clearCart();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Đã có lỗi xảy ra khi gửi đơn."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (completed) {
    const completedBranch = getBranchById(completed.province);
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-lime-200 bg-white p-6 shadow-lg sm:p-8">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-100 text-passion">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h1 className="mt-4 text-2xl font-extrabold text-navy">
              Đặt hàng thành công!
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Đại lý Cửu Hội <strong>{completedBranch.province}</strong> đã tiếp nhận yêu cầu của bạn và sẽ liên hệ xác nhận trong ít phút.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2">
              <span className="text-xs font-semibold text-slate-500">
                Mã đơn hàng:
              </span>
              <span className="text-base font-extrabold text-navy tabular-nums">
                {completed.orderCode}
              </span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(completed.orderCode);
                  setCopiedCode(true);
                  setTimeout(() => setCopiedCode(false), 2000);
                }}
                className="text-slate-500 hover:text-navy"
                aria-label="Sao chép mã đơn hàng"
              >
                {copiedCode ? (
                  <Check className="h-4 w-4 text-passion" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Primary Action: Send Order via Zalo */}
          <div className="mt-6 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-center">
            <p className="text-xs font-semibold text-[#0B3B70]">
              Gửi ngay chi tiết đơn qua Zalo để kỹ thuật viên chốt lịch lắp nhanh chóng:
            </p>
            <a
              href={buildZaloOrderLink(completed.zaloMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0068FF] px-6 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-blue-700"
            >
              <MessageCircle className="h-5 w-5" />
              Gửi đơn ngay qua Zalo (Đã điền sẵn thông tin)
            </a>
          </div>

          {completed.paymentMethod === "vietqr" && (
            <div className="mt-5">
              <VietQrCard
                amount={completed.grandTotal}
                transferNote={completed.orderCode}
              />
            </div>
          )}

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/tra-cuu-don-hang"
              className="rounded-full border border-slate-300 px-5 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              Tra cứu đơn hàng
            </Link>
            <Link
              href="/"
              className="rounded-full bg-navy px-5 py-2.5 text-xs font-bold text-white hover:bg-[#0B3B70]"
            >
              Quay về trang chủ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:py-10">
      <div className="mb-6">
        <div className="text-xs font-extrabold uppercase tracking-wider text-cta">
          Đặt hàng nhanh · Không cần đăng nhập
        </div>
        <h1 className="mt-1 text-2xl font-extrabold text-navy sm:text-3xl">
          Đặt mua &amp; Hẹn lịch lắp tận nơi 3 tỉnh
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-8 lg:grid-cols-12"
      >
        {/* LEFT: Customer & Delivery Form */}
        <div className="space-y-6 lg:col-span-7">
          {/* 1. Customer Type Switch */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-navy">
              1. Chọn đối tượng đặt hàng
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setCustomerType("retail")}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  customerType === "retail"
                    ? "border-[#0B3B70] bg-blue-50/70 ring-2 ring-blue-100"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
                  <User className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-navy">
                    Khách lẻ (Giao &amp; lắp đặt)
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    Kỹ thuật lắp tận nhà, kiểm tra sạc &amp; đổi bình cũ
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setCustomerType("wholesale")}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  customerType === "wholesale"
                    ? "border-cta bg-orange-50/70 ring-2 ring-orange-100"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cta text-white">
                  <Building2 className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-extrabold text-navy">
                    Đại lý / Tiệm sửa xe (Đặt sỉ)
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    Chiết khấu số lượng lớn, giao tuyến xe trong ngày
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* 2. Delivery & Contact Info */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-navy">
              2. Thông tin nhận hàng &amp; Khu vực
            </h2>

            {/* Province selector buttons */}
            <div className="mt-3">
              <label className="block text-xs font-bold text-slate-700">
                Chọn tỉnh / đại lý phụ trách *
              </label>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {AGENCY_CONFIG.branches.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setProvince(b.id)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold transition ${
                      province === b.id
                        ? "border-[#0B3B70] bg-[#0B3B70] text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    {b.province}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-slate-500">
                Đại lý phụ trách: <strong>{branch.city}</strong> · {branch.installTime}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="order-name"
                  className="block text-xs font-bold text-slate-700"
                >
                  Họ và tên *
                </label>
                <input
                  id="order-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B3B70] focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="order-phone"
                  className="block text-xs font-bold text-slate-700"
                >
                  Số điện thoại / Zalo *
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09xx.xxx.xxx"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-[#0B3B70] focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            {customerType === "wholesale" && (
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="order-shop"
                    className="block text-xs font-bold text-slate-700"
                  >
                    Tên cửa hàng / Tiệm sửa xe
                  </label>
                  <input
                    id="order-shop"
                    type="text"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="VD: Cửa hàng Xe điện Minh Phát"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B3B70] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="order-qty"
                    className="block text-xs font-bold text-slate-700"
                  >
                    Số lượng nhập dự kiến
                  </label>
                  <select
                    id="order-qty"
                    value={estimatedQuantity}
                    onChange={(e) => setEstimatedQuantity(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0B3B70] focus:outline-none"
                  >
                    <option value="5 – 10 bộ">5 – 10 bộ (Giá thợ)</option>
                    <option value="10 – 30 bộ">10 – 30 bộ (Đại lý cấp 2)</option>
                    <option value="Trên 30 bộ">Trên 30 bộ (Đại lý cấp 1)</option>
                  </select>
                </div>
              </div>
            )}

            <div className="mt-4">
              <label
                htmlFor="order-address"
                className="block text-xs font-bold text-slate-700"
              >
                Địa chỉ giao &amp; lắp đặt ({branch.province}){" "}
                {customerType === "retail" ? "*" : ""}
              </label>
              <input
                id="order-address"
                type="text"
                required={customerType === "retail"}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder={`Số nhà, tên đường, phường/xã tại ${branch.province}`}
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B3B70] focus:outline-none"
              />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="order-vehicle"
                  className="block text-xs font-bold text-slate-700"
                >
                  Dòng xe đang dùng (để mang đúng bình &amp; dây nối)
                </label>
                <input
                  id="order-vehicle"
                  type="text"
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(e.target.value)}
                  placeholder="VD: Vespa Dibao 5 bình, M133 4 bình..."
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B3B70] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="order-note"
                  className="block text-xs font-bold text-slate-700"
                >
                  Ghi chú thêm (giờ lắp thuận tiện...)
                </label>
                <input
                  id="order-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="VD: Lắp sau 17h chiều, kiểm tra giúp cục sạc..."
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B3B70] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 3. Payment Method: COD vs VietQR */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-navy">
              3. Phương thức thanh toán
            </h2>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod("cod")}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  paymentMethod === "cod"
                    ? "border-[#0B3B70] bg-blue-50/70 ring-2 ring-blue-100"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-passion" />
                <div>
                  <div className="text-sm font-extrabold text-navy">
                    COD — Kiểm tra &amp; lắp xong mới trả tiền
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    Đo điện áp từng bình, trừ tiền bình cũ trực tiếp tại chỗ
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("vietqr")}
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  paymentMethod === "vietqr"
                    ? "border-[#0B3B70] bg-blue-50/70 ring-2 ring-blue-100"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <QrCode className="mt-0.5 h-5 w-5 shrink-0 text-[#0B3B70]" />
                <div>
                  <div className="text-sm font-extrabold text-navy">
                    Chuyển khoản VietQR
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    Tự tạo mã QR đúng số tiền đơn hàng, quét nhanh 5 giây
                  </div>
                </div>
              </button>
            </div>

            {paymentMethod === "vietqr" && (
              <div className="mt-4">
                <VietQrCard
                  amount={showPrice ? totals.grandTotal : 0}
                  transferNote={previewTransferNote}
                  compact
                />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Order Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 shadow-sm">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-navy">
              <ShoppingBag className="h-4 w-4 text-cta" />
              Chi tiết đơn hàng ({totals.itemCount})
            </h2>

            {cart.length === 0 ? (
              <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-4">
                <p className="text-xs font-semibold text-slate-600">
                  Giỏ hàng đang trống. Bạn vẫn có thể gửi yêu cầu tư vấn/đặt sỉ hoặc thêm nhanh 1 bộ phổ biến bên dưới:
                </p>
                <div className="mt-3 space-y-2">
                  {PRODUCTS.slice(0, 3).map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 p-2"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-slate-900">
                          {p.shortName}
                        </div>
                        <div className="text-[11px] font-bold text-cta tabular-nums">
                          {showPrice ? formatVnd(p.packPrice) : "Liên hệ báo giá"}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => addToCart(p.id, "pack", 1, false)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full bg-navy px-2.5 py-1 text-[11px] font-bold text-white hover:bg-cta"
                      >
                        <Plus className="h-3 w-3" />
                        Chọn
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {cart.map((item) => (
                  <div
                    key={item.key}
                    className="rounded-xl border border-slate-200 bg-white p-3"
                  >
                    <div className="flex gap-3">
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-100">
                        <ProductImage
                          src={item.product.images[0]}
                          alt={item.product.shortName}
                          modelCode={item.product.modelCode}
                          aspectClass="aspect-square"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="line-clamp-1 text-xs font-extrabold text-slate-900">
                          {item.product.shortName}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {item.purchaseMode === "pack"
                            ? item.product.packLabel
                            : "Lẻ 1 bình"}{" "}
                          × {item.quantity}
                        </div>
                        <div className="mt-1 text-xs font-extrabold text-cta tabular-nums">
                          {showPrice ? formatVnd(item.lineTotal) : "Báo giá theo thời điểm"}
                        </div>
                      </div>
                    </div>

                    <label className="mt-2 flex cursor-pointer items-center gap-2 border-t border-slate-100 pt-2 text-[11px] font-semibold text-lime-800">
                      <input
                        type="checkbox"
                        checked={item.tradeIn}
                        onChange={() => toggleItemTradeIn(item.key)}
                        className="h-3.5 w-3.5 rounded border-slate-300 text-passion"
                      />
                      <RefreshCw className="h-3 w-3" />
                      {showPrice
                        ? `Đổi bình cũ (-${formatVnd(item.tradeInAmountPerItem * item.quantity)})`
                        : "Có bình cũ đổi lại (khấu trừ theo giá thời điểm)"}
                    </label>
                  </div>
                ))}
              </div>
            )}

            {/* Totals Breakdown */}
            <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-sm">
              {showPrice ? (
                <>
                  <div className="flex justify-between text-slate-600">
                    <span>Tạm tính</span>
                    <span className="font-semibold tabular-nums">
                      {formatVnd(totals.subtotal)}
                    </span>
                  </div>
                  {totals.tradeInTotal > 0 && (
                    <div className="flex justify-between text-lime-700">
                      <span>Trừ thu hồi bình cũ</span>
                      <span className="font-bold tabular-nums">
                        -{formatVnd(totals.tradeInTotal)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>Công lắp đặt nội thành ({branch.city})</span>
                    <span className="font-bold text-passion">Miễn phí</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2.5 text-base font-extrabold text-navy">
                    <span>Tổng thanh toán dự kiến</span>
                    <span className="text-cta tabular-nums">
                      {formatVnd(totals.grandTotal)}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-between text-slate-600">
                    <span>Tổng số lượng</span>
                    <span className="font-bold text-navy tabular-nums">
                      {totals.itemCount} bộ/sản phẩm
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2.5 text-base font-extrabold text-navy">
                    <span>Giá thanh toán</span>
                    <span className="text-cta">Báo giá theo thời điểm</span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Đại lý {branch.province} sẽ liên hệ báo giá sỉ/lẻ chính xác ngay khi nhận đơn.
                  </p>
                </>
              )}
            </div>

            {error && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-cta px-6 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-cta-hover disabled:opacity-60"
            >
              {submitting
                ? "Đang gửi đơn..."
                : customerType === "wholesale"
                ? "Gửi yêu cầu đặt sỉ & Nhận báo giá"
                : "Xác nhận đặt hàng"}
            </button>

            <p className="mt-3 text-center text-[11px] text-slate-500">
              Hoàn tất sẽ hiện mã đơn và nút gửi thẳng qua Zalo đại lý {branch.province}.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
