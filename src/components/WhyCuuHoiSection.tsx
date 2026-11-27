import React from "react";
import {
  Award,
  ShieldCheck,
  Cpu,
  Flame,
  Tv,
  Calendar,
  ExternalLink,
} from "lucide-react";

const PILLARS = [
  {
    icon: Award,
    stat: "13+ năm · 50+ tỉnh thành",
    title: "Hệ thống phân phối toàn quốc",
    desc: "Công ty TNHH Cửu Hội đồng hành cùng hơn 400 đại lý trên 50+ tỉnh thành với nguồn hàng ổn định, minh bạch hóa đơn chứng từ.",
    image: "/images/cuuhoi/trust-phylion-factory.jpg",
  },
  {
    icon: ShieldCheck,
    stat: "Cục Đăng Kiểm VN",
    title: "Kiểm định chất lượng nghiêm ngặt",
    desc: "Đơn vị tiên phong đưa đoàn Cục Đăng Kiểm Việt Nam sang kiểm tra trực tiếp nhà máy, cấp chứng nhận hợp quy cho từng dòng Passion & Phylion.",
    image: "/images/cuuhoi/trust-dang-kiem.jpg",
  },
  {
    icon: Flame,
    stat: "Vỏ ABS nguyên sinh",
    title: "Chống phồng & xúc tác đất hiếm",
    desc: "Sử dụng 100% chì mới tinh khiết, xúc tác đất hiếm và vỏ nhựa ABS nguyên sinh chịu nhiệt cao, chống phồng rộp và cháy nổ.",
    image: "/images/cuuhoi/trust-abs-plastic.jpg",
  },
  {
    icon: Cpu,
    stat: "100% dây chuyền Robot",
    title: "Tự động hóa độ chính xác 99.9%",
    desc: "Toàn bộ công đoạn sản xuất và kiểm tra chất lượng đồng bộ bằng Robot giúp từng bình có điện áp cân bằng tuyệt đối khi ghép bộ.",
    image: "/images/cuuhoi/trust-robot-line.jpg",
  },
];

export function WhyCuuHoiSection() {
  return (
    <section className="mx-auto max-w-[1280px] px-4 pt-12 sm:px-6 lg:pt-16">
      <div className="max-w-2xl">
        <div className="text-xs font-extrabold uppercase tracking-wider text-cta">
          Bảo chứng chất lượng từ cuuhoi.vn
        </div>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
          Vì sao hàng trăm đại lý &amp; khách hàng chọn Ắc quy Cửu Hội?
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Chất lượng thật được kiểm chứng bởi Cục Đăng Kiểm Việt Nam, truyền thông VTV và mạng lưới đại lý khắp 50 tỉnh thành.
        </p>
      </div>

      {/* 4 Pillars Grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:shadow-card-hover"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-navy/90 px-2.5 py-1 text-[11px] font-bold text-lime-300 backdrop-blur-sm">
                  <Icon className="h-3.5 w-3.5" />
                  {pillar.stat}
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-base font-extrabold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {pillar.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Press & Official Event Strip: VTV + Phylion */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* VTV Press Card */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] sm:flex-row">
          <div className="relative h-52 w-full shrink-0 bg-slate-900 sm:h-auto sm:w-52">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/cuuhoi/media-vtv.jpg"
              alt="VTV đưa tin về Ắc quy Cửu Hội"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md bg-red-600 px-2 py-0.5 text-[11px] font-extrabold text-white">
              <Tv className="h-3 w-3" />
              VTV ĐƯA TIN
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-red-600">
                Truyền thông quốc gia đánh giá
              </div>
              <h3 className="mt-1 text-base font-extrabold text-navy">
                Cách sạc thông minh trên Ắc quy Cửu Hội
              </h3>
              <blockquote className="mt-2 border-l-2 border-lime-500 pl-3 text-sm italic leading-relaxed text-slate-700">
                &ldquo;Ắc quy Cửu Hội không cần đợi gần hết điện mới sạc, chỉ cần chạy về để nguội tầm 30 phút là sạc được ngay.&rdquo;
              </blockquote>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
              <span>Nguồn: Báo điện tử VTV.vn</span>
              <a
                href="https://vtv.vn/doi-song/su-that-ve-xe-dien-ma-nguoi-dung-it-nghi-den-20221229103202809.htm"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#0B3B70] hover:underline"
              >
                Đọc bài VTV
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Phylion Event Card */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] sm:flex-row">
          <div className="relative h-52 w-full shrink-0 bg-slate-900 sm:h-auto sm:w-52">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/cuuhoi/media-phylion-ceremony.jpg"
              alt="Sự kiện Pin Lithium Phylion hợp tác cùng Cửu Hội"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-md bg-[#0B3B70] px-2 py-0.5 text-[11px] font-extrabold text-white">
              <Calendar className="h-3 w-3" />
              09/12/2022
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B3B70]">
                Hợp tác chiến lược độc quyền
              </div>
              <h3 className="mt-1 text-base font-extrabold text-navy">
                Phylion (Tinh Hằng) chính thức vào Việt Nam
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Ngày <strong>09/12/2022 tại Trung tâm Hội nghị Quốc gia Hà Nội</strong>, Phylion (Tinh Hằng) chính thức ra mắt tại Việt Nam thông qua đối tác chiến lược Công ty TNHH Cửu Hội — mở ra kỷ nguyên Pin Lithium BMS chính ngạch, đồng hành cùng hệ sinh thái PSG Năng Lượng Việt Nam.
              </p>
            </div>
            <div className="mt-3 text-xs font-semibold text-lime-700">
              Phân phối trực tiếp tại Gia Lai · Kon Tum · Phú Yên
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
