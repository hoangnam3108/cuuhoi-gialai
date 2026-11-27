"use client";

import React, { useState } from "react";
import {
  Building2,
  CheckCircle2,
  Truck,
  ShieldCheck,
  Percent,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  AGENCY_CONFIG,
  ProvinceKey,
  buildZaloOrderLink,
  getBranchById,
} from "@/config/agency";
import { useStore } from "@/context/StoreContext";

const WHOLESALE_TIERS = [
  {
    tier: "Gói Tiệm sửa xe / Thợ",
    qty: "Từ 5 – 14 bộ / đơn",
    perks: [
      "Chiết khấu giá thợ trực tiếp trên từng mã Passion, Zman, Phylion",
      "Gửi xe khách trong ngày đi toàn bộ huyện Gia Lai, Kon Tum, Phú Yên",
      "Hỗ trợ đổi bảo hành phồng 7–10 tháng & lỗi NSX 13–20 tháng ngay tại đại lý tỉnh",
    ],
  },
  {
    tier: "Gói Cửa hàng xe điện",
    qty: "Từ 15 – 49 bộ / tháng",
    perks: [
      "Bảng giá đại lý cấp 2 cạnh tranh tại khu vực Tây Nguyên – Phú Yên",
      "Hỗ trợ kệ trưng bày, biển bảng nhận diện Passion & Cửu Hội",
      "Thu gom bình chì cũ số lượng lớn giá cao, thanh toán linh hoạt",
    ],
  },
  {
    tier: "Đại lý phân phối khu vực",
    qty: "Từ 50+ bộ / tháng",
    perks: [
      "Chính sách giá gốc nhập sỉ + thưởng doanh số theo quý/năm",
      "Đầy đủ hóa đơn VAT, giấy chứng nhận Cục Đăng Kiểm VN",
      "Ưu tiên nguồn hàng mùa cao điểm tựu trường không lo đứt mã",
    ],
  },
];

export default function WholesalePage() {
  const { province, setProvince } = useStore();
  const branch = getBranchById(province);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [shopName, setShopName] = useState("");
  const [address, setAddress] = useState("");
  const [estimatedQuantity, setEstimatedQuantity] = useState("5 – 14 bộ");
  const [interestedBrands, setInterestedBrands] = useState<string[]>([
    "Passion Black Gold / Graphene King",
    "Ắc quy Zman",
  ]);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [orderCode, setOrderCode] = useState<string | null>(null);
  const [error, setError] = useState("");

  const toggleBrand = (label: string) => {
    setInterestedBrands((prev) =>
      prev.includes(label) ? prev.filter((b) => b !== label) : [...prev, label]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!fullName.trim() || !phone.trim()) {
      setError("Vui lòng nhập Họ tên và Số điện thoại Zalo.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerType: "wholesale",
          province: branch.province,
          fullName: fullName.trim(),
          phone: phone.trim(),
          shopName: shopName.trim(),
          address: address.trim(),
          estimatedQuantity,
          note: `Quan tâm: ${interestedBrands.join(", ")}. ${note.trim()}`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || "Gửi đăng ký thất bại.");
      }
      setOrderCode(data.orderCode);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Đã có lỗi xảy ra.");
    } finally {
      setSubmitting(false);
    }
  };

  const zaloSummary = `Đăng ký bảng giá sỉ #${orderCode || "MOI"} — ${shopName || "Tiệm/Đại lý"} (${fullName}, SĐT: ${phone}) tại ${branch.province}. SL dự kiến: ${estimatedQuantity}. Dòng quan tâm: ${interestedBrands.join(", ")}.`;

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:py-12">
      {/* Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-navy via-[#0B3B70] to-slate-900 p-6 text-white sm:p-9">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-cta px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
          <Building2 className="h-3.5 w-3.5" />
          Chính sách phân phối B2B · Gia Lai · Kon Tum · Phú Yên
        </div>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
          Báo giá sỉ Ắc quy Cửu Hội cho Đại lý &amp; Tiệm sửa xe
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200">
          Nguồn hàng nhập khẩu chính ngạch Passion, Zman và Pin Lithium Phylion luôn sẵn hàng tại TP. Pleiku, TP. Kon Tum và TP. Tuy Hòa — chiết khấu cao, đổi bảo hành nhanh tại tỉnh, hỗ trợ thu gom bình cũ giá tốt.
        </p>

        <div className="mt-5 flex flex-wrap gap-4 text-xs font-semibold text-lime-300">
          <span className="inline-flex items-center gap-1.5">
            <Percent className="h-4 w-4" /> Chiết khấu sỉ theo bậc số lượng
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Truck className="h-4 w-4" /> Gửi nhà xe trong ngày mọi huyện
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" /> Chứng từ Cục Đăng Kiểm &amp; VAT
          </span>
        </div>
      </div>

      {/* 3 Tiers */}
      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {WHOLESALE_TIERS.map((item) => (
          <div
            key={item.tier}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card"
          >
            <div className="text-xs font-extrabold uppercase tracking-wider text-cta">
              {item.qty}
            </div>
            <h2 className="mt-1 text-lg font-extrabold text-navy">
              {item.tier}
            </h2>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600">
              {item.perks.map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-passion" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Registration Form */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card lg:col-span-7">
          {orderCode ? (
            <div className="py-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-100 text-passion">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="mt-3 text-xl font-extrabold text-navy">
                Đã tiếp nhận đăng ký giá sỉ #{orderCode}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Phụ trách đại lý {branch.province} sẽ gửi bảng giá sỉ chi tiết qua Zalo số <strong>{phone}</strong> trong vòng 15 phút.
              </p>
              <a
                href={buildZaloOrderLink(zaloSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0068FF] px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
              >
                <MessageCircle className="h-4 w-4" />
                Nhận bảng giá ngay qua Zalo
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-xl font-extrabold text-navy">
                Đăng ký nhận bảng giá sỉ hiện hành
              </h2>
              <p className="text-xs text-slate-500">
                Áp dụng cho tiệm sửa xe máy, cửa hàng xe điện và cộng tác viên tại Gia Lai, Kon Tum, Phú Yên.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Họ tên chủ tiệm / Người liên hệ *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Anh/Chị..."
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B3B70] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Số điện thoại / Zalo *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="09xx.xxx.xxx"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-[#0B3B70] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Tên tiệm sửa xe / Cửa hàng
                  </label>
                  <input
                    type="text"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    placeholder="VD: Cửa hàng Xe điện Hòa Phát"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B3B70] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Tỉnh / Thành phố
                  </label>
                  <select
                    value={province}
                    onChange={(e) => setProvince(e.target.value as ProvinceKey)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0B3B70] focus:outline-none"
                  >
                    <option value="gia-lai">Gia Lai</option>
                    <option value="kon-tum">Kon Tum</option>
                    <option value="phu-yen">Phú Yên</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Huyện / Địa chỉ cửa hàng
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="VD: Chư Sê, Gia Lai hoặc Sông Cầu, Phú Yên"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B3B70] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700">
                    Quy mô nhập dự kiến
                  </label>
                  <select
                    value={estimatedQuantity}
                    onChange={(e) => setEstimatedQuantity(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0B3B70] focus:outline-none"
                  >
                    <option value="5 – 14 bộ">5 – 14 bộ / đơn</option>
                    <option value="15 – 49 bộ">15 – 49 bộ / tháng</option>
                    <option value="Trên 50 bộ">Trên 50 bộ / tháng</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="text-xs font-bold text-slate-700">
                  Dòng sản phẩm quan tâm
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[
                    "Passion Black Gold / Graphene King",
                    "Pin Lithium Phylion (PSG)",
                    "Ắc quy Zman",
                    "Thu đổi bình cũ số lượng lớn",
                  ].map((label) => {
                    const checked = interestedBrands.includes(label);
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => toggleBrand(label)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                          checked
                            ? "bg-navy text-white"
                            : "border border-slate-300 bg-slate-50 text-slate-700"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700">
                  Ghi chú thêm
                </label>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Ghi chú các mã bình hay bán tại khu vực của bạn..."
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B3B70] focus:outline-none"
                />
              </div>

              {error && (
                <div className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-cta px-6 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-cta-hover disabled:opacity-60"
              >
                {submitting ? "Đang gửi đăng ký..." : "Gửi yêu cầu nhận bảng giá sỉ"}
              </button>
            </form>
          )}
        </div>

        {/* Direct Hotline Panel */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
            <h3 className="text-base font-extrabold text-navy">
              Liên hệ trực tiếp Phụ trách Kinh doanh Sỉ
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Cần gửi gấp trong ngày về các huyện Gia Lai, Kon Tum, Phú Yên? Gọi hoặc nhắn Zalo trực tiếp để kiểm tra hàng và chốt giá sỉ ngay.
            </p>
            <div className="mt-4 space-y-2.5">
              <a
                href={`tel:${AGENCY_CONFIG.hotlineTel}`}
                className="flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-[#0B3B70] tabular-nums"
              >
                <Phone className="h-4 w-4 text-lime-400" />
                Hotline sỉ: {AGENCY_CONFIG.hotlineDisplay}
              </a>
              <a
                href={AGENCY_CONFIG.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#0068FF] px-5 py-3 text-sm font-bold text-white hover:bg-blue-700"
              >
                <MessageCircle className="h-4 w-4" />
                Nhắn Zalo nhận bảng giá PDF
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
