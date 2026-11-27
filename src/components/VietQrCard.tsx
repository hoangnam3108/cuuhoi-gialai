"use client";

import React, { useState } from "react";
import { QrCode, Copy, Check } from "lucide-react";
import { AGENCY_CONFIG, buildVietQrUrl } from "@/config/agency";
import { formatVnd } from "@/lib/format";

interface VietQrCardProps {
  amount: number;
  transferNote: string;
  compact?: boolean;
}

export function VietQrCard({
  amount,
  transferNote,
  compact = false,
}: VietQrCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  const isPlaceholderAccount =
    AGENCY_CONFIG.vietqr.accountNumber.includes("[") ||
    AGENCY_CONFIG.vietqr.accountNumberRaw === "0900000000";

  const qrUrl = buildVietQrUrl(amount, transferNote);
  const showFallback = isPlaceholderAccount || imgFailed;

  const handleCopy = () => {
    const text = `NH: ${AGENCY_CONFIG.vietqr.bankName} | STK: ${AGENCY_CONFIG.vietqr.accountNumber} | Chu TK: ${AGENCY_CONFIG.vietqr.accountName} | So tien: ${formatVnd(amount)} | ND: ${transferNote}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`flex flex-col items-center gap-4 rounded-xl border border-blue-200 bg-slate-50 p-4 sm:flex-row ${
        compact ? "text-left" : ""
      }`}
    >
      {/* QR Graphic Box */}
      <div className="flex h-44 w-44 shrink-0 flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-2.5 text-center shadow-sm">
        {!showFallback ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={qrUrl}
            alt="Mã chuyển khoản VietQR đại lý Cửu Hội"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-dashed border-blue-300 bg-gradient-to-br from-blue-50 to-slate-50 p-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0B3B70] text-white shadow-sm">
              <QrCode className="h-7 w-7" />
            </div>
            <div className="mt-2 text-[11px] font-extrabold text-navy">
              VietQR Tự Động
            </div>
            <div className="mt-0.5 text-[10px] font-bold text-cta tabular-nums">
              {amount > 0 ? formatVnd(amount) : "Theo báo giá"}
            </div>
            <div className="mt-1 rounded bg-white px-1.5 py-0.5 text-[9px] font-semibold text-slate-500 ring-1 ring-slate-200">
              Cập nhật STK tại agency.ts
            </div>
          </div>
        )}
      </div>

      {/* Bank Details */}
      <div className="w-full space-y-1.5 text-left text-xs text-slate-700">
        <div className="flex items-center justify-between gap-2">
          <div className="text-sm font-extrabold text-navy">
            Thông tin chuyển khoản VietQR
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-passion" />
                Đã chép
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                Sao chép
              </>
            )}
          </button>
        </div>
        <div>
          Ngân hàng: <strong>{AGENCY_CONFIG.vietqr.bankName}</strong>
        </div>
        <div>
          Số tài khoản:{" "}
          <strong className="tabular-nums">
            {AGENCY_CONFIG.vietqr.accountNumber}
          </strong>
        </div>
        <div>
          Chủ tài khoản: <strong>{AGENCY_CONFIG.vietqr.accountName}</strong>
        </div>
        <div>
          Số tiền:{" "}
          <strong className="text-cta tabular-nums">
            {amount > 0 ? formatVnd(amount) : "Theo báo giá xác nhận"}
          </strong>
        </div>
        <div className="text-[11px] text-slate-500">
          Nội dung CK:{" "}
          <code className="rounded bg-white px-1.5 py-0.5 font-semibold text-navy ring-1 ring-slate-200">
            {transferNote}
          </code>
        </div>
      </div>
    </div>
  );
}
