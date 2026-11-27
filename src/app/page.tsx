import React from "react";
import { HeroFinder } from "@/components/HeroFinder";
import { TrustStrip } from "@/components/TrustStrip";
import { FlashSaleSection } from "@/components/FlashSaleSection";
import { PassionCollectionSection } from "@/components/PassionCollectionSection";
import { PhylionCollectionSection } from "@/components/PhylionCollectionSection";
import { WhyCuuHoiSection } from "@/components/WhyCuuHoiSection";
import { BranchesAndReviewsSection } from "@/components/BranchesAndReviewsSection";
import { WholesaleBannerSection } from "@/components/WholesaleBannerSection";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. Hero Section 2 cột (Tìm bình thông minh + Promo Thu cũ đổi mới / Sỉ) */}
      <HeroFinder />

      {/* 2. Dải 4 Cam Kết */}
      <TrustStrip />

      {/* 3. Khối Ưu Đãi Thay Bình Trọn Bộ (Countdown + Tab lọc + Product Card) */}
      <FlashSaleSection />

      {/* 4. Bộ sưu tập Ắc quy Passion (+ đường dẫn Ắc quy Zman) */}
      <PassionCollectionSection />

      {/* 5. Bộ sưu tập Pin Lithium Phylion (PSG) + Bảng so sánh trực quan */}
      <PhylionCollectionSection />

      {/* 6. Vì sao chọn Ắc quy Cửu Hội & VTV / Sự kiện Phylion */}
      <WhyCuuHoiSection />

      {/* 7, 8, 9. Hệ thống 3 điểm phân phối + Phản hồi khách hàng/đại lý + Cẩm nang */}
      <BranchesAndReviewsSection />

      {/* 10. Khối CTA Hợp tác Đại lý / Báo giá sỉ */}
      <WholesaleBannerSection />
    </div>
  );
}
