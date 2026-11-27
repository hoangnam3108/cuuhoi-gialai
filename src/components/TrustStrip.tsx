import React from "react";
import { ShieldCheck, Award, Truck, CreditCard } from "lucide-react";

const COMMITMENTS = [
  {
    icon: ShieldCheck,
    title: "100% Chính hãng Cửu Hội",
    desc: "Chứng nhận Cục Đăng Kiểm VN",
    accent: "text-lime-700 bg-lime-100",
  },
  {
    icon: Award,
    title: "Bảo hành vượt trội",
    desc: "7–10T đổi phồng · 13–18T lỗi NSX",
    accent: "text-cta bg-orange-100",
  },
  {
    icon: Truck,
    title: "Giao lắp nhanh 3 tỉnh",
    desc: "Gia Lai, Kon Tum, Phú Yên",
    accent: "text-[#0B3B70] bg-blue-100",
  },
  {
    icon: CreditCard,
    title: "Thanh toán linh hoạt",
    desc: "COD, VietQR, trừ tiền bình cũ ngay",
    accent: "text-emerald-700 bg-emerald-100",
  },
];

export function TrustStrip() {
  return (
    <section
      aria-label="4 cam kết đại lý Cửu Hội"
      className="mx-auto max-w-[1280px] px-4 pt-5 sm:px-6"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {COMMITMENTS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 transition hover:border-slate-300 hover:bg-white"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.accent}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-bold text-slate-900">
                  {item.title}
                </div>
                <div className="truncate text-xs text-slate-500">
                  {item.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
