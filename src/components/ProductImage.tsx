"use client";

import React, { useState } from "react";
import { BatteryCharging, ShieldCheck } from "lucide-react";

interface ProductImageProps {
  src: string;
  alt: string;
  modelCode?: string;
  specBadge?: string;
  brandLabel?: string;
  className?: string;
  aspectClass?: string;
  objectFit?: "contain" | "cover";
  priority?: boolean;
}

export function ProductImage({
  src,
  alt,
  modelCode,
  specBadge,
  brandLabel,
  className = "",
  aspectClass = "aspect-square",
  objectFit = "contain",
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-slate-900 via-[#0B3B70] to-slate-900 p-4 text-center text-white ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-lime-500/20 blur-xl" />
        <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-lime-400 ring-1 ring-white/20">
          <BatteryCharging className="h-6 w-6" />
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-lime-300">
          {brandLabel || "CỬU HỘI CHÍNH HÃNG"}
        </span>
        <span className="mt-1 text-base font-extrabold tracking-tight text-white tabular-nums">
          {modelCode || "PASSION / PHYLION"}
        </span>
        {specBadge && (
          <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-slate-100 tabular-nums">
            <ShieldCheck className="h-3 w-3 text-lime-400" />
            {specBadge}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-white ${aspectClass} ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setHasError(true)}
        className={`h-full w-full transition-transform duration-300 ${
          objectFit === "cover"
            ? "object-cover"
            : "object-contain p-2.5 group-hover:scale-[1.03]"
        }`}
      />
    </div>
  );
}
