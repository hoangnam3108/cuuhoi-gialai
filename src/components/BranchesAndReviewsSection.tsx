"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Star,
  BookOpen,
  ArrowRight,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/config/agency";
import { useStore } from "@/context/StoreContext";
import { TESTIMONIALS } from "@/data/testimonials";
import { ARTICLES } from "@/data/articles";

export function BranchesAndReviewsSection() {
  const { province, setProvince } = useStore();

  return (
    <>
      {/* SECTION 7: HỆ THỐNG 3 ĐIỂM PHÂN PHỐI GIA LAI - KON TUM - PHÚ YÊN */}
      <section className="mx-auto max-w-[1280px] px-4 pt-12 sm:px-6 lg:pt-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-cta">
              Phủ sóng Tây Nguyên &amp; Duyên hải Nam Trung Bộ
            </div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Hệ thống 3 điểm phân phối &amp; lắp đặt tận nơi
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Chọn khu vực gần bạn để nhận ưu tiên điều kỹ thuật viên lắp đặt và đổi bảo hành nhanh ngay tại tỉnh.
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3.5 py-1.5 text-xs font-semibold text-slate-700">
            <Clock className="h-3.5 w-3.5 text-cta" />
            {AGENCY_CONFIG.workingHours}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {AGENCY_CONFIG.branches.map((branch) => {
            const isSelected = province === branch.id;
            return (
              <div
                key={branch.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                  isSelected
                    ? "border-[#0B3B70] bg-blue-50/40 shadow-md ring-1 ring-[#0B3B70]/20"
                    : "border-slate-200 bg-white shadow-card hover:border-slate-300"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          isSelected
                            ? "bg-[#0B3B70] text-white"
                            : "bg-slate-100 text-navy"
                        }`}
                      >
                        <MapPin className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold text-navy">
                          Chi nhánh {branch.province}
                        </h3>
                        <div className="text-xs font-semibold text-slate-500">
                          Đại lý khu vực {branch.city}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setProvince(branch.id)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                        isSelected
                          ? "bg-lime-600 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {isSelected ? "Đang chọn" : "Chọn khu vực"}
                    </button>
                  </div>

                  <div className="mt-4 space-y-2.5 text-xs text-slate-600">
                    <p className="rounded-lg bg-white/80 p-2.5 font-medium text-slate-800 ring-1 ring-slate-200/70">
                      <strong className="text-slate-900">Địa chỉ:</strong>{" "}
                      {branch.address}
                    </p>
                    <p>
                      <strong className="text-slate-800">Phạm vi lắp đặt:</strong>{" "}
                      {branch.deliveryArea}
                    </p>
                    <p className="flex items-start gap-1.5 text-lime-800">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lime-600" />
                      <span>{branch.installTime}</span>
                    </p>
                    <p className="italic text-slate-500">{branch.terrainNote}</p>
                  </div>
                </div>

                <div className="mt-5 space-y-2">
                  <div className="grid grid-cols-3 gap-2">
                    <a
                      href={`tel:${branch.phoneTel}`}
                      className="inline-flex items-center justify-center gap-1 rounded-full bg-cta px-3 py-2 text-xs font-bold text-white transition hover:bg-cta-hover"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Gọi ngay
                    </a>
                    <a
                      href={branch.zaloUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded-full bg-[#0068FF] px-3 py-2 text-xs font-bold text-white transition hover:bg-blue-700"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Zalo
                    </a>
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded-full border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      Bản đồ
                    </a>
                  </div>
                  <Link
                    href={`/khu-vuc/${branch.id}`}
                    className="block text-center text-xs font-bold text-[#0B3B70] hover:underline"
                  >
                    Xem bảng dịch vụ lắp tận nơi tại {branch.province} →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 8: PHẢN HỒI KHÁCH HÀNG & ĐẠI LÝ ĐỐI TÁC (Pastel cards like TheBookland) */}
      <section className="mx-auto max-w-[1280px] px-4 pt-12 sm:px-6 lg:pt-16">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-passion-dark">
              Đánh giá thực tế từ khách lẻ &amp; đối tác 3–6 năm
            </div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Khách hàng &amp; Đại lý nói gì về Ắc quy Cửu Hội?
            </h2>
          </div>
          <Link
            href="/bao-gia-si"
            className="text-sm font-bold text-cta hover:underline"
          >
            Trở thành đại lý đối tác →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 ${item.bgTone}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 ring-1 ring-slate-200/80">
                    {item.yearsPartner ? item.yearsPartner : "Khách lắp tận nơi"} · {item.province}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-800">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-4 border-t border-slate-900/10 pt-3">
                <div className="text-sm font-extrabold text-slate-900">
                  {item.name}
                </div>
                <div className="text-xs text-slate-600">{item.role}</div>
                <div className="mt-1 text-[11px] font-semibold text-[#0B3B70]">
                  Đang dùng: {item.productUsed}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 9: CẨM NANG SỬ DỤNG ẮC QUY (4-Card Grid + Link to all 6) */}
      <section className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:py-16">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0B3B70]">
              <BookOpen className="h-4 w-4 text-cta" />
              Kiến thức kỹ thuật chuẩn Cửu Hội
            </div>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
              Cẩm nang chọn bình, sạc đúng cách &amp; nâng cấp Pin Lithium
            </h2>
          </div>
          <Link
            href="/cam-nang"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-cta hover:underline"
          >
            Xem đủ {ARTICLES.length} bài cẩm nang
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ARTICLES.slice(0, 4).map((article) => (
            <Link
              key={article.slug}
              href={`/cam-nang/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.thumbnail}
                  alt={article.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-navy shadow-sm">
                  {article.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <div className="text-[11px] font-medium text-slate-400 tabular-nums">
                  {article.publishedAt} · {article.readTime}
                </div>
                <h3 className="mt-1.5 line-clamp-2 text-sm font-extrabold leading-snug text-slate-900 group-hover:text-[#0B3B70]">
                  {article.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600">
                  {article.excerpt}
                </p>
                <div className="mt-auto pt-3 text-xs font-bold text-cta">
                  Đọc chi tiết →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
