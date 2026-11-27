"use client";

import React, { useEffect, useState } from "react";
import { Phone, MessageCircle, ArrowUp } from "lucide-react";
import { AGENCY_CONFIG } from "@/config/agency";

export function FloatingBar() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      <a
        href={`tel:${AGENCY_CONFIG.hotlineTel}`}
        aria-label="Gọi Hotline đặt bình nhanh"
        className="group flex items-center gap-2 rounded-full bg-cta px-3.5 py-2.5 text-white shadow-lg shadow-orange-600/25 transition hover:bg-cta-hover"
      >
        <Phone className="h-4 w-4 shrink-0" />
        <span className="hidden text-xs font-bold sm:inline tabular-nums">
          {AGENCY_CONFIG.hotlineDisplay}
        </span>
      </a>

      <a
        href={AGENCY_CONFIG.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn Zalo tư vấn ắc quy"
        className="flex items-center gap-2 rounded-full bg-[#0068FF] px-3.5 py-2.5 text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-700"
      >
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span className="hidden text-xs font-bold sm:inline">Nhắn Zalo</span>
      </a>

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Cuộn lên đầu trang"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-md transition hover:bg-navy hover:text-white"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
