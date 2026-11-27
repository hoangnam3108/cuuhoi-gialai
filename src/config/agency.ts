export type ProvinceKey = "gia-lai" | "kon-tum" | "phu-yen";

export interface BranchInfo {
  id: ProvinceKey;
  province: string;
  shortName: string;
  city: string;
  address: string;
  phone: string;
  phoneTel: string;
  zaloUrl: string;
  mapUrl: string;
  deliveryArea: string;
  installTime: string;
  terrainNote: string;
}

export const AGENCY_CONFIG = {
  // Chỉnh sửa tập trung toàn bộ thông tin đại lý tại đây
  name: "Ắc Quy Cửu Hội - Đại lý Gia Lai, Kon Tum, Phú Yên",
  shortName: "Ắc Quy Cửu Hội",
  regionLabel: "Gia Lai · Kon Tum · Phú Yên",
  tagline: "Đại lý phân phối chính thức Passion, Zman & Pin Lithium Phylion",
  hotlineDisplay: "0918.086.977",
  hotlineTel: "0918086977",
  secondaryHotlineDisplay: "0911.780.305",
  secondaryHotlineTel: "0911780305",
  hotlines: [
    { display: "0918.086.977", tel: "0918086977" },
    { display: "0911.780.305", tel: "0911780305" },
    { display: "0906.443.446", tel: "0906443446" },
  ],
  zaloUrl: "https://zalo.me/0911780305",
  fanpageUrl: "https://facebook.com/acquycuuhoi.gialaikontumphuyen",
  workingHours: "07:30 – 20:00 (Thứ 2 – Chủ Nhật, hỗ trợ giao lắp tận nơi)",
  email: "dailycuuhoi.taynguyen@gmail.com",

  // Chế độ hiển thị giá: "show_price" (hiện giá + ưu đãi) hoặc "contact" (hiện nút Liên hệ báo giá)
  pricingMode: "show_price" as "show_price" | "contact",
  priceNote: "Giá tham khảo đại lý — liên hệ Zalo để nhận ưu đãi lắp tận nơi & chiết khấu sỉ",

  // Thông tin chuyển khoản VietQR (BIDV)
  vietqr: {
    bankCode: "BIDV",
    bankName: "BIDV (Ngân hàng Đầu tư và Phát triển Việt Nam)",
    accountNumber: "6320031963",
    accountNumberRaw: "6320031963",
    accountName: "ĐẠI LÝ ẮC QUY CỬU HỘI",
    accountNameRaw: "DAI LY AC QUY CUU HOI",
  },

  // Chính sách bảo hành chung chính hãng Cửu Hội
  warrantySummary: {
    swelling: "7 – 10 tháng đổi mới nếu phồng bình",
    defect: "13 – 18 tháng (tới 20 tháng dòng Graphene King) đổi mới lỗi NSX",
    origin: "100% nhập khẩu chính ngạch Công ty TNHH Cửu Hội · Chứng nhận Cục Đăng Kiểm VN",
  },

  // Hệ thống 3 điểm phân phối & lắp đặt
  branches: [
    {
      id: "gia-lai",
      province: "Gia Lai",
      shortName: "Gia Lai",
      city: "TP. Pleiku",
      address: "[Địa chỉ kho/cửa hàng TP. Pleiku, Gia Lai]",
      phone: "0918.086.977",
      phoneTel: "0918086977",
      zaloUrl: "https://zalo.me/0911780305",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=TP+Pleiku+Gia+Lai",
      deliveryArea: "TP. Pleiku, TX. An Khê, TX. Ayun Pa, Chư Sê, Đak Đoa, Ia Grai, Chư Păh & toàn tỉnh Gia Lai",
      installTime: "Lắp tận nơi 30–60 phút nội thành Pleiku · Giao xe khách trong ngày các huyện",
      terrainNote: "Tư vấn chuyên sâu dòng tải khỏe cho đường đèo dốc phố núi Pleiku – Tây Nguyên",
    },
    {
      id: "kon-tum",
      province: "Kon Tum",
      shortName: "Kon Tum",
      city: "TP. Kon Tum",
      address: "[Địa chỉ kho/cửa hàng TP. Kon Tum, Kon Tum]",
      phone: "0911.780.305",
      phoneTel: "0911780305",
      zaloUrl: "https://zalo.me/0911780305",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=TP+Kon+Tum+Kon+Tum",
      deliveryArea: "TP. Kon Tum, Đăk Hà, Ngọc Hồi, Đăk Tô, Sa Thầy, Kon Plông (Măng Đen) & toàn tỉnh Kon Tum",
      installTime: "Lắp tận nơi 30–60 phút tại TP. Kon Tum · Gửi nhanh tuyến QL14 & QL24 trong ngày",
      terrainNote: "Khuyến nghị Graphene King 6024AH / 6036.2AH chịu tải tốt, bền bỉ mùa mưa lạnh cao nguyên",
    },
    {
      id: "phu-yen",
      province: "Phú Yên",
      shortName: "Phú Yên",
      city: "TP. Tuy Hòa",
      address: "[Địa chỉ kho/cửa hàng TP. Tuy Hòa, Phú Yên]",
      phone: "0906.443.446",
      phoneTel: "0906443446",
      zaloUrl: "https://zalo.me/0911780305",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=TP+Tuy+Hoa+Phu+Yen",
      deliveryArea: "TP. Tuy Hòa, TX. Đông Hòa, TX. Sông Cầu, Tuy An, Phú Hòa, Tây Hòa, Sơn Hòa & toàn tỉnh Phú Yên",
      installTime: "Giao & lắp tận nơi 30–45 phút tại TP. Tuy Hòa · Gửi tuyến QL1A nhanh trong ngày",
      terrainNote: "Vỏ nhựa ABS nguyên sinh kín khít chống ăn mòn hơi muối biển, chống phồng nắng nóng miền Trung",
    },
  ] as BranchInfo[],
};

export function getBranchById(id: ProvinceKey): BranchInfo {
  return (
    AGENCY_CONFIG.branches.find((b) => b.id === id) ?? AGENCY_CONFIG.branches[0]
  );
}

export function buildZaloOrderLink(message: string): string {
  const base = AGENCY_CONFIG.zaloUrl.replace(/\/$/, "");
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildVietQrUrl(amount: number, addInfo: string): string {
  const { bankCode, accountNumberRaw, accountNameRaw } = AGENCY_CONFIG.vietqr;
  const cleanAmount = Math.max(0, Math.round(amount));
  return `https://img.vietqr.io/image/${bankCode}-${accountNumberRaw}-compact2.png?amount=${cleanAmount}&addInfo=${encodeURIComponent(
    addInfo
  )}&accountName=${encodeURIComponent(accountNameRaw)}`;
}
