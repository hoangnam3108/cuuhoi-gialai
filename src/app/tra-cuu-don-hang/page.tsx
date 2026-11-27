"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ClipboardList,
  MessageCircle,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { AGENCY_CONFIG, buildZaloOrderLink, getBranchById } from "@/config/agency";
import { formatVnd } from "@/lib/format";

export default function OrderTrackingPage() {
  const { savedOrders } = useStore();
  const [query, setQuery] = useState("");

  const matched = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return savedOrders;
    return savedOrders.filter(
      (o) =>
        o.orderCode.toLowerCase().includes(q) ||
        o.phone.toLowerCase().includes(q) ||
        o.fullName.toLowerCase().includes(q)
    );
  }, [savedOrders, query]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-navy to-[#0B3B70] p-6 text-white">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-lime-300">
          <ClipboardList className="h-4 w-4" />
          Tra cứu trạng thái đơn hàng
        </div>
        <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
          Kiểm tra đơn đặt bình &amp; lịch lắp đặt
        </h1>
        <p className="mt-1 text-sm text-slate-200">
          Nhập mã đơn hàng (VD: CH-...) hoặc số điện thoại bạn đã đặt trên thiết bị này.
        </p>

        <div className="mt-4 flex items-center rounded-full bg-white p-1.5 pl-4">
          <Search className="mr-2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Nhập mã đơn hàng hoặc số điện thoại..."
            className="w-full bg-transparent text-sm text-slate-900 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6">
        {matched.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 text-center">
            <h2 className="text-base font-extrabold text-navy">
              {query
                ? `Không tìm thấy đơn hàng khớp "${query}" trên trình duyệt này`
                : "Bạn chưa có đơn hàng nào được lưu trên thiết bị này"}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Nếu bạn đã đặt qua điện thoại hoặc thiết bị khác, hãy nhắn Zalo kèm SĐT để nhân viên đại lý kiểm tra lịch giao lắp ngay.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <a
                href={buildZaloOrderLink(
                  `Xin chào Đại lý Cửu Hội, tôi muốn tra cứu đơn hàng: ${query || "[Nhập mã đơn / SĐT]"}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0068FF] px-5 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
              >
                <MessageCircle className="h-4 w-4" />
                Tra cứu nhanh qua Zalo
              </a>
              <Link
                href="/danh-muc/tat-ca"
                className="rounded-full bg-navy px-5 py-2.5 text-xs font-bold text-white hover:bg-cta"
              >
                Xem sản phẩm Ắc quy Cửu Hội
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {matched.map((order) => {
              const branch = getBranchById(order.province);
              return (
                <div
                  key={order.orderCode}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-xs text-slate-500">Mã đơn: </span>
                      <span className="text-base font-extrabold text-navy tabular-nums">
                        {order.orderCode}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-lime-100 px-3 py-1 text-xs font-bold text-lime-800">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {order.status}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2 text-xs text-slate-600 sm:grid-cols-2">
                    <div>
                      Khách hàng:{" "}
                      <strong className="text-slate-900">
                        {order.fullName}
                      </strong>{" "}
                      ({order.phone})
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-cta" />
                      Khu vực: <strong>{branch.province}</strong>
                    </div>
                    {order.address && (
                      <div className="sm:col-span-2">
                        Địa chỉ: <strong>{order.address}</strong>
                      </div>
                    )}
                  </div>

                  {order.items.length > 0 && (
                    <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs">
                      {order.items.map((item, idx) => (
                        <div
                          key={`${item.name}-${idx}`}
                          className="flex items-center justify-between py-1"
                        >
                          <span className="font-semibold text-slate-800">
                            {item.name} × {item.quantity}
                            {item.tradeIn ? " (Đổi bình cũ)" : ""}
                          </span>
                          <span className="font-bold text-cta tabular-nums">
                            {item.lineTotal > 0
                              ? formatVnd(item.lineTotal)
                              : "Theo báo giá"}
                          </span>
                        </div>
                      ))}
                      <div className="mt-2 flex justify-between border-t border-slate-200 pt-2 text-sm font-extrabold text-navy">
                        <span>Tổng thanh toán</span>
                        <span className="text-cta tabular-nums">
                          {order.grandTotal > 0
                            ? formatVnd(order.grandTotal)
                            : "Theo báo giá xác nhận"}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                    <span>Hotline hỗ trợ: {AGENCY_CONFIG.hotlineDisplay}</span>
                    <a
                      href={buildZaloOrderLink(
                        `Tôi muốn hỏi tiến độ đơn hàng #${order.orderCode} (${order.phone})`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#0068FF] hover:underline"
                    >
                      Nhắn Zalo hỏi tiến độ →
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
