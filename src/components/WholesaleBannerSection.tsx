import React from "react";
import Link from "next/link";
import { Building2, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { AGENCY_CONFIG } from "@/config/agency";

export function WholesaleBannerSection() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 pb-14 sm:px-6 lg:pb-16">
      <div className="relative overflow-hidden rounded-2xl border border-lime-300/60 bg-gradient-to-r from-navy via-[#0B3B70] to-navy p-6 text-white shadow-lg sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-lime-400/20 blur-2xl" />

        <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-lime-400/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-lime-300">
              <Building2 className="h-3.5 w-3.5" />
              Hợp tác Đại lý · Tiệm sửa xe Gia Lai, Kon Tum, Phú Yên
            </div>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Cần nguồn Ắc quy Passion, Zman, Pin Phylion giá sỉ ổn định?
            </h2>
            <p className="mt-1.5 text-sm text-slate-200">
              Chính sách chiết khấu theo bậc số lượng, gửi xe khách trong ngày đi mọi huyện, đổi bảo hành phồng 7–10 tháng trực tiếp ngay tại đại lý khu vực.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/bao-gia-si"
              className="inline-flex items-center gap-2 rounded-full bg-cta px-5 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-cta-hover"
            >
              Đăng ký nhận bảng giá sỉ
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={AGENCY_CONFIG.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0068FF] px-4 py-3 text-xs font-bold text-white transition hover:bg-blue-700"
            >
              <MessageCircle className="h-4 w-4" />
              Nhắn Zalo
            </a>
            <a
              href={`tel:${AGENCY_CONFIG.hotlineTel}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-3 text-xs font-bold text-white ring-1 ring-white/20 transition hover:bg-white/20 tabular-nums"
            >
              <Phone className="h-4 w-4 text-lime-400" />
              {AGENCY_CONFIG.hotlineDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
