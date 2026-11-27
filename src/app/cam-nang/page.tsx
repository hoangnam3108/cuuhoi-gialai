import React from "react";
import Link from "next/link";
import { BookOpen, ChevronRight } from "lucide-react";
import { ARTICLES } from "@/data/articles";

export const metadata = {
  title: "Cẩm nang sử dụng Ắc quy & Pin Lithium xe điện",
  description:
    "Tổng hợp kiến thức chuẩn từ Cửu Hội về cách chọn bình Passion, xử lý sự cố sạc có mùi khét, tìm hiểu mạch BMS trên Pin Phylion và kinh nghiệm nâng cấp Pin Lithium.",
};

export default function HandbookListPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-8 sm:px-6 lg:py-10">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500">
        <Link href="/" className="hover:text-navy">
          Trang chủ
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-semibold text-slate-800">Cẩm nang ắc quy</span>
      </nav>

      <div className="mt-4 rounded-2xl bg-gradient-to-r from-navy via-[#0B3B70] to-slate-900 p-6 text-white sm:p-8">
        <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-lime-300">
          <BookOpen className="h-4 w-4" />
          Kiến thức kỹ thuật chuẩn Cửu Hội
        </div>
        <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
          Cẩm nang sử dụng &amp; bảo dưỡng Ắc quy xe điện
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-200">
          Hướng dẫn chọn đúng mã bình cho xe đạp điện, xe máy điện, sạc đúng cách tăng tuổi thọ gấp đôi và giải đáp chi tiết về Pin Lithium Phylion BMS.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ARTICLES.map((article) => (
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
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-navy shadow-sm">
                {article.category}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="text-xs font-medium text-slate-400 tabular-nums">
                {article.publishedAt} · {article.readTime}
              </div>
              <h2 className="mt-1.5 text-base font-extrabold leading-snug text-slate-900 group-hover:text-[#0B3B70]">
                {article.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {article.excerpt}
              </p>
              <div className="mt-auto pt-4 text-xs font-extrabold text-cta">
                Đọc bài viết →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
