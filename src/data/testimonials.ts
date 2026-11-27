export interface Testimonial {
  id: string;
  name: string;
  role: string;
  province: "Gia Lai" | "Kon Tum" | "Phú Yên";
  yearsPartner?: string;
  type: "retail" | "dealer";
  rating: number;
  productUsed: string;
  quote: string;
  bgTone: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Anh Trần Minh Quang",
    role: "Chủ cửa hàng xe điện Quang Phát",
    province: "Gia Lai",
    yearsPartner: "Hợp tác 5 năm",
    type: "dealer",
    rating: 5,
    productUsed: "Passion 4822.3AH & Graphene King 6024AH",
    quote:
      "Đường dốc Pleiku thử bình ghê lắm, trước bán nhiều hãng hay bị phồng sớm mất khách. Từ ngày chuyển sang nhập Ắc quy Passion Cửu Hội tỷ lệ bảo hành giảm hẳn, có bình lỗi đại lý đổi rất nhanh nên anh em thợ yên tâm.",
    bgTone: "bg-lime-50/80 border-lime-200/80",
  },
  {
    id: "t2",
    name: "Chị Nguyễn Thị Thu Hà",
    role: "Phụ huynh học sinh lớp 10",
    province: "Phú Yên",
    type: "retail",
    rating: 5,
    productUsed: "Passion Black Gold 4814AH (Bộ 4 bình)",
    quote:
      "Gọi buổi trưa mà 35 phút sau kỹ thuật đã tới tận nhà ở Tuy Hòa thay bộ 4 bình cho con gái đi học. Còn đo lại cục sạc cũ, trừ thẳng tiền 4 bình cũ vào hóa đơn nên rất minh bạch và tiết kiệm.",
    bgTone: "bg-sky-50/80 border-sky-200/80",
  },
  {
    id: "t3",
    name: "Anh Lê Văn Hùng",
    role: "Chủ tiệm sửa xe điện Hùng Thịnh",
    province: "Kon Tum",
    yearsPartner: "Hợp tác 4 năm",
    type: "dealer",
    rating: 5,
    productUsed: "Passion 6036.2AH & Ắc quy Zman",
    quote:
      "Mùa tựu trường nhu cầu thay bình ở TP. Kon Tum và Đăk Hà tăng mạnh, kho giao hàng đúng hẹn, đủ mã từ bình phổ thông Zman đến Graphene King đi xa. Khách chạy hơn 2 năm quay lại vẫn khen bình giữ điện tốt.",
    bgTone: "bg-amber-50/80 border-amber-200/80",
  },
  {
    id: "t4",
    name: "Chú Phạm Văn Dũng",
    role: "Khách nâng cấp xe máy điện",
    province: "Gia Lai",
    type: "retail",
    rating: 5,
    productUsed: "Pin Lithium Phylion 4824 (48V-24Ah)",
    quote:
      "Trước bộ 4 bình chì nặng quá, vợ tôi dắt xe lên bậc thềm rất cực. Đổi sang Pin Phylion 4824 nhẹ tênh chưa tới 10kg, xe chạy êm bốc hơn hẳn, có mạch BMS nên sạc qua đêm trong nhà cũng yên tâm.",
    bgTone: "bg-emerald-50/80 border-emerald-200/80",
  },
  {
    id: "t5",
    name: "Anh Võ Thành Nam",
    role: "Đại lý phụ tùng xe điện Sông Cầu",
    province: "Phú Yên",
    yearsPartner: "Hợp tác 6 năm",
    type: "dealer",
    rating: 5,
    productUsed: "Phân phối trọn bộ Passion & Phylion",
    quote:
      "Khách vùng biển hay lo phồng bình trời nắng. Ắc quy Cửu Hội có giấy Đăng Kiểm rõ ràng, chính sách đổi phồng 7–10 tháng ăn đứt các dòng trôi nổi nên tư vấn khách chốt rất nhanh.",
    bgTone: "bg-orange-50/80 border-orange-200/80",
  },
  {
    id: "t6",
    name: "Bạn Hoàng Gia Bảo",
    role: "Sinh viên đi làm thêm",
    province: "Kon Tum",
    type: "retail",
    rating: 5,
    productUsed: "Passion Graphene King 6024AH (Bộ 5 bình)",
    quote:
      "Mình chạy xe Xmen mỗi ngày gần 40km cả đi học lẫn đi làm. Thay bộ 5 bình Graphene King 6024AH thấy lên dốc cầu Đăk Bla mượt, đi 2 ngày mới phải sạc một lần.",
    bgTone: "bg-slate-50 border-slate-200",
  },
];
