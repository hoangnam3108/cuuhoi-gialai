"use client";

import React from "react";
import Link from "next/link";
import {
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { AGENCY_CONFIG } from "@/config/agency";

export function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & Agency Info */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 p-1.5 ring-1 ring-white/15">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/cuuhoi/logo-cuu-hoi.png"
                  alt="Logo Ắc quy Cửu Hội"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="text-base font-extrabold text-white">
                  ẮC QUY CỬU HỘI
                </div>
                <div className="text-xs font-medium text-lime-400">
                  Đại lý Gia Lai · Kon Tum · Phú Yên
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Đại lý phân phối chính thức Ắc quy Passion, Ắc quy Zman và Pin Lithium Phylion (PSG) nhập khẩu chính ngạch Công ty TNHH Cửu Hội. Giao lắp tận nơi, thu bình cũ giá cao và cung cấp nguồn sỉ ổn định cho cửa hàng xe điện 3 tỉnh.
            </p>

            <div className="mt-4 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 shrink-0 text-lime-400" />
                <span>{AGENCY_CONFIG.workingHours}</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cta" />
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 tabular-nums">
                  <span>Hotline / Zalo:</span>
                  {AGENCY_CONFIG.hotlines.map((h, idx) => (
                    <React.Fragment key={h.tel}>
                      <a
                        href={`tel:${h.tel}`}
                        className="font-bold text-white hover:text-lime-400"
                      >
                        {h.display}
                      </a>
                      {idx < AGENCY_CONFIG.hotlines.length - 1 && (
                        <span className="text-slate-600">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={AGENCY_CONFIG.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0068FF] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-blue-600"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Zalo nhận đơn
              </a>
              <a
                href={AGENCY_CONFIG.fanpageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Fanpage
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          {/* Col 2: Sản phẩm chính hãng */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
              Sản phẩm chính hãng
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/danh-muc/ac-quy-passion" className="hover:text-lime-400">
                  Ắc quy Passion
                </Link>
              </li>
              <li>
                <Link href="/danh-muc/passion-black-gold" className="hover:text-lime-400">
                  Passion Black Gold
                </Link>
              </li>
              <li>
                <Link href="/danh-muc/passion-graphene-king" className="hover:text-lime-400">
                  Passion Graphene King
                </Link>
              </li>
              <li>
                <Link href="/danh-muc/pin-lithium-phylion" className="hover:text-lime-400">
                  Pin Lithium Phylion (PSG)
                </Link>
              </li>
              <li>
                <Link href="/danh-muc/ac-quy-zman" className="hover:text-lime-400">
                  Ắc quy Zman
                </Link>
              </li>
              <li>
                <Link href="/danh-muc/nang-cap-pin-lithium" className="hover:text-lime-400">
                  Nâng cấp Pin Lithium
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Hỗ trợ & Dịch vụ */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
              Hỗ trợ khách hàng
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/dat-hang" className="hover:text-lime-400">
                  Đặt hàng &amp; Lắp tận nơi
                </Link>
              </li>
              <li>
                <Link href="/bao-gia-si" className="hover:text-lime-400">
                  Báo giá sỉ Đại lý / Thợ
                </Link>
              </li>
              <li>
                <Link href="/tra-cuu-don-hang" className="hover:text-lime-400">
                  Tra cứu đơn hàng
                </Link>
              </li>
              <li>
                <Link href="/cam-nang" className="hover:text-lime-400">
                  Cẩm nang sử dụng ắc quy
                </Link>
              </li>
              <li>
                <Link href="/khu-vuc/gia-lai" className="hover:text-lime-400">
                  Đại lý Gia Lai
                </Link>
              </li>
              <li>
                <Link href="/khu-vuc/kon-tum" className="hover:text-lime-400">
                  Đại lý Kon Tum
                </Link>
              </li>
              <li>
                <Link href="/khu-vuc/phu-yen" className="hover:text-lime-400">
                  Đại lý Phú Yên
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: 3 điểm phân phối */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-white">
              Hệ thống 3 điểm phân phối &amp; lắp đặt
            </h3>
            <div className="mt-4 space-y-3">
              {AGENCY_CONFIG.branches.map((branch) => (
                <div
                  key={branch.id}
                  className="rounded-xl border border-white/10 bg-white/5 p-3 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <Link
                      href={`/khu-vuc/${branch.id}`}
                      className="inline-flex items-center gap-1.5 font-bold text-white hover:text-lime-400"
                    >
                      <MapPin className="h-3.5 w-3.5 text-cta" />
                      Đại lý {branch.province} ({branch.city})
                    </Link>
                    <a
                      href={`tel:${branch.phoneTel}`}
                      className="font-semibold text-lime-400 tabular-nums"
                    >
                      {branch.phone}
                    </a>
                  </div>
                  <p className="mt-1 text-slate-400">{branch.address}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legal & Certification Strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 md:flex-row md:items-center">
          <div>
            © {new Date().getFullYear()} {AGENCY_CONFIG.name}. Sản phẩm nhập khẩu chính ngạch Công ty TNHH Cửu Hội.
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-lime-500/30 bg-lime-500/10 px-3.5 py-1.5 text-[11px] font-semibold text-lime-300">
            <ShieldCheck className="h-4 w-4 text-lime-400" />
            Chứng nhận Cục Đăng Kiểm VN · BH Phồng 7–10 tháng · Lỗi NSX 13–20 tháng
          </div>
        </div>
      </div>
    </footer>
  );
}
