import { ProvinceKey } from "@/config/agency";

export interface ProvinceSeoData {
  slug: ProvinceKey;
  name: string;
  fullTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  districts: string[];
  terrainTitle: string;
  terrainAdvice: string;
  recommendedSlugs: string[];
  shippingHighlights: string[];
  localFaq: { q: string; a: string }[];
}

export const PROVINCE_SEO_DATA: Record<ProvinceKey, ProvinceSeoData> = {
  "gia-lai": {
    slug: "gia-lai",
    name: "Gia Lai",
    fullTitle: "Đại lý Ắc Quy Cửu Hội Gia Lai — Giao lắp tận nơi TP. Pleiku & các huyện",
    metaDescription:
      "Đại lý chính thức Ắc quy Cửu Hội tại Gia Lai (Passion, Zman, Pin Lithium Phylion). Giao lắp tận nơi TP. Pleiku, Chư Sê, An Khê, Ayun Pa. Thu bình cũ đổi mới, bảo hành phồng 7-10 tháng.",
    heroTitle: "Ắc quy Cửu Hội chính hãng tại Gia Lai",
    heroSubtitle:
      "Kho phân phối trực tiếp tại TP. Pleiku — lắp đặt tận nhà trong 30–60 phút, gửi xe khách trong ngày đi toàn tỉnh Gia Lai. Chuyên tư vấn dòng tải khỏe leo dốc phố núi.",
    districts: [
      "TP. Pleiku",
      "TX. An Khê",
      "TX. Ayun Pa",
      "Huyện Chư Sê",
      "Huyện Đak Đoa",
      "Huyện Ia Grai",
      "Huyện Chư Păh",
      "Huyện Chư Prông",
      "Huyện Đức Cơ",
      "Huyện Mang Yang",
      "Huyện Krông Pa",
      "Huyện Phú Thiện",
    ],
    terrainTitle: "Tư vấn chọn bình cho địa hình đèo dốc phố núi Gia Lai",
    terrainAdvice:
      "Đặc thù đường phố Pleiku và các huyện Gia Lai có nhiều con dốc dài liên tục. Khi xe điện lên dốc, động cơ rút dòng xả lớn khiến các loại bình kém chất lượng rất nhanh tụt áp và nóng phồng. Chúng tôi khuyến nghị Passion Graphene King 6024AH / 6036.2AH hoặc Pin Lithium Phylion 6030 / 7224 (dòng xả 45A–50A) để xe leo dốc khỏe và giữ tuổi thọ 3–5 năm.",
    recommendedSlugs: [
      "ac-quy-passion-graphene-king-6024ah",
      "ac-quy-passion-graphene-king-6036-2ah",
      "ac-quy-passion-black-gold-4814ah",
      "pin-lithium-phylion-7224",
    ],
    shippingHighlights: [
      "Miễn phí công kiểm tra sạc, đo tải động cơ và lắp đặt tận nhà nội thành TP. Pleiku.",
      "Thu lại bộ bình cũ ngay tại nhà, trừ tiền trực tiếp vào đơn hàng mới.",
      "Cấp nguồn sỉ giá xưởng cho tiệm sửa xe, cửa hàng xe điện tại Chư Sê, An Khê, Ayun Pa.",
    ],
    localFaq: [
      {
        q: "Ở các huyện như Chư Sê, An Khê, Đức Cơ có giao hàng trong ngày không?",
        a: "Có. Kho TP. Pleiku gửi hàng theo các tuyến xe khách quen hoặc giao tận nơi cho đơn đại lý trong ngày. Mọi bộ bình đều được đo áp từng viên và dán tem bảo hành Cửu Hội trước khi đóng gói.",
      },
      {
        q: "Xe máy điện đi đường dốc Pleiku nên thay bình nào bền bỉ?",
        a: "Với xe máy điện 5 bình 60V, Passion Graphene King 6024AH (nặng 7kg/bình, bảo hành phồng 10 tháng, lỗi NSX 20 tháng) hoặc 6036.2AH (36.2Ah) là lựa chọn rất phù hợp cho đường dốc cao.",
      },
    ],
  },
  "kon-tum": {
    slug: "kon-tum",
    name: "Kon Tum",
    fullTitle: "Đại lý Ắc Quy Cửu Hội Kon Tum — Thay bình xe điện tận nơi TP. Kon Tum",
    metaDescription:
      "Phân phối chính hãng Ắc quy Passion, Zman và Pin Lithium Phylion tại Kon Tum. Lắp tận nơi TP. Kon Tum, Đăk Hà, Ngọc Hồi, Đăk Tô, Sa Thầy, Măng Đen. Bảo hành đổi mới chính hãng.",
    heroTitle: "Ắc quy Cửu Hội chính hãng tại Kon Tum",
    heroSubtitle:
      "Hỗ trợ thay bình xe đạp điện, xe máy điện tận nhà tại TP. Kon Tum và giao nhanh toàn tuyến QL14, QL24 (Đăk Hà, Ngọc Hồi, Đăk Tô, Măng Đen).",
    districts: [
      "TP. Kon Tum",
      "Huyện Đăk Hà",
      "Huyện Ngọc Hồi",
      "Huyện Đăk Tô",
      "Huyện Sa Thầy",
      "Huyện Kon Rẫy",
      "Huyện Kon Plông (Măng Đen)",
      "Huyện Đăk Glei",
      "Huyện Tu Mơ Rông",
    ],
    terrainTitle: "Giải pháp ắc quy bền bỉ cho khí hậu cao nguyên & đường dốc Kon Tum",
    terrainAdvice:
      "Kon Tum có mùa mưa kéo dài, độ ẩm cao và nhiều đoạn đường đồi dốc quanh Đăk Hà, Ngọc Hồi, Măng Đen. Vỏ nhựa ABS nguyên sinh kín khít của Ắc quy Passion giúp chống ẩm mốc, hạn chế oxy hóa cực bình, kết hợp công nghệ Graphene giữ điện tốt cả trong tiết trời se lạnh sáng sớm.",
    recommendedSlugs: [
      "ac-quy-passion-graphene-king-6024ah",
      "ac-quy-passion-black-gold-4822-3ah",
      "ac-quy-passion-black-gold-4814ah",
      "pin-lithium-phylion-4824",
    ],
    shippingHighlights: [
      "Kỹ thuật viên hỗ trợ thay bình, vệ sinh cọc nối chống mô-ve tận nơi tại TP. Kon Tum.",
      "Kiểm tra bộ sạc miễn phí tránh tình trạng sạc quá áp gây phồng bình mới.",
      "Chiết khấu đại lý và hỗ trợ đổi bảo hành nhanh ngay tại kho Kon Tum không cần chờ gửi đi xa.",
    ],
    localFaq: [
      {
        q: "Bảo hành bình phồng tại Kon Tum có phải gửi ra Hà Nội không?",
        a: "Không. Đại lý khu vực Kon Tum tiếp nhận kiểm tra và đổi mới trực tiếp theo đúng chính sách 7–10 tháng phồng bình và 13–20 tháng lỗi NSX của Cửu Hội.",
      },
      {
        q: "Tôi mở tiệm sửa xe máy ở Ngọc Hồi / Đăk Hà muốn nhập sỉ ắc quy Passion và Zman?",
        a: "Quý tiệm chỉ cần để lại SĐT tại trang Báo giá sỉ hoặc nhắn Zalo, đại lý sẽ gửi bảng giá đại lý theo số lượng kèm chính sách hỗ trợ trưng bày và vận chuyển.",
      },
    ],
  },
  "phu-yen": {
    slug: "phu-yen",
    name: "Phú Yên",
    fullTitle: "Đại lý Ắc Quy Cửu Hội Phú Yên — Giao lắp tận nơi TP. Tuy Hòa & toàn tỉnh",
    metaDescription:
      "Đại lý chính thức Ắc quy Cửu Hội tại Phú Yên (TP. Tuy Hòa, Đông Hòa, Sông Cầu, Tuy An, Phú Hòa). Cung cấp Passion, Zman, Pin Lithium Phylion chống nóng phồng, đổi bình cũ giá cao.",
    heroTitle: "Ắc quy Cửu Hội chính hãng tại Phú Yên",
    heroSubtitle:
      "Kho hàng sẵn đủ mã tại TP. Tuy Hòa — lắp đặt tận nơi 30–45 phút nội thành, gửi nhanh dọc QL1A đi Sông Cầu, Tuy An, Đông Hòa, Tây Hòa, Sơn Hòa.",
    districts: [
      "TP. Tuy Hòa",
      "TX. Đông Hòa",
      "TX. Sông Cầu",
      "Huyện Tuy An",
      "Huyện Phú Hòa",
      "Huyện Tây Hòa",
      "Huyện Sơn Hòa",
      "Huyện Sông Hinh",
      "Huyện Đồng Xuân",
    ],
    terrainTitle: "Chống phồng bình mùa nắng nóng & hơi muối biển Phú Yên",
    terrainAdvice:
      "Khí hậu nắng gắt mùa hè kết hợp hơi muối vùng ven biển Tuy Hòa – Sông Cầu – Tuy An dễ làm ắc quy thường nhanh nóng phồng và rỉ sét đầu cực. Ắc quy Passion vỏ nhựa ABS nguyên sinh vân nổi tản nhiệt cùng Pin Lithium LFP Phylion có mạch BMS tự ngắt quá nhiệt là giải pháp an toàn và kinh tế dài hạn.",
    recommendedSlugs: [
      "ac-quy-passion-black-gold-4822-3ah",
      "ac-quy-passion-black-gold-4814ah",
      "pin-lithium-phylion-4812d",
      "pin-lithium-phylion-6425",
    ],
    shippingHighlights: [
      "Lắp đặt tận nhà chỉ 30–45 phút tại TP. Tuy Hòa, hỗ trợ cứu hộ xe hết bình giữa đường.",
      "Xử lý chống ăn mòn đầu cực miễn phí cho khách sống gần khu vực ven biển.",
      "Có sẵn dịch vụ nâng cấp Pin Lithium Phylion nhẹ xe, mang vào nhà sạc tiện lợi.",
    ],
    localFaq: [
      {
        q: "Trời Phú Yên nắng nóng, sạc ắc quy Cửu Hội cần lưu ý gì?",
        a: "Theo khuyến nghị từ chuyên gia Cửu Hội trên VTV, không cần đợi xe kiệt sạch điện mới sạc; chỉ cần đi về để bình nguội khoảng 30 phút ở nơi thoáng mát rồi cắm sạc bằng bộ sạc chuẩn đúng điện áp.",
      },
      {
        q: "Khách ở TX. Sông Cầu hoặc Đông Hòa có đổi bình cũ được không?",
        a: "Được. Khi giao lắp tận nơi hoặc gửi hàng 2 chiều qua nhà xe quen tuyến QL1A, chúng tôi vẫn áp dụng mức thu đổi bình cũ minh bạch theo từng cỡ bình.",
      },
    ],
  },
};
