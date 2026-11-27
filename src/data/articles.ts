export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  thumbnail: string;
  excerpt: string;
  relatedProductSlugs: string[];
  sections: ArticleSection[];
}

export const ARTICLES: Article[] = [
  {
    slug: "6024ah-hay-6036-2ah-giai-thich-2-phien-ban-passion-graphene-king",
    title: "6024AH Hay 6036.2AH? Giải thích dễ hiểu 2 phiên bản Passion Graphene King",
    category: "Tư vấn chọn bình",
    publishedAt: "02/10/2026",
    readTime: "4 phút đọc",
    thumbnail: "/images/cuuhoi/blog-6024-vs-6036.jpg",
    excerpt:
      "Cùng thuộc dòng Graphene King 12V cho xe máy điện nhưng 6024AH (7.0kg) và 6036.2AH (9.72kg) khác biệt rõ rệt về dung lượng, kích thước hộc và số chu kỳ sạc xả.",
    relatedProductSlugs: [
      "ac-quy-passion-graphene-king-6024ah",
      "ac-quy-passion-graphene-king-6036-2ah",
    ],
    sections: [
      {
        heading: "1. Điểm giống nhau giữa Passion Graphene King 6024AH và 6036.2AH",
        paragraphs: [
          "Cả hai phiên bản đều thuộc phân khúc cao cấp nhất trong dòng ắc quy axit-chì của Công ty TNHH Cửu Hội. Cả hai sử dụng công nghệ vật liệu Graphene kết hợp xúc tác đất hiếm, chì mới 100%, vỏ nhựa ABS nguyên sinh chống phồng và được sản xuất trên dây chuyền tự động hóa bằng Robot.",
          "Cả hai đều có điện áp danh định 12V/bình, điện áp ngưỡng 10.5V và thường được ghép bộ 5 bình (60V) cho các dòng xe máy điện tại Việt Nam.",
        ],
      },
      {
        heading: "2. Khác biệt cốt lõi về thông số kỹ thuật",
        paragraphs: [
          "Sự khác nhau lớn nhất nằm ở dung lượng lưu trữ, trọng lượng bản cực và số chu kỳ sạc xả — quyết định trực tiếp đến quãng đường di chuyển và kích thước khoang lắp đặt:",
        ],
        bullets: [
          "Passion Graphene King 6024AH: Dung lượng ~24Ah, trọng lượng 7.0 kg/bình, vỏ đen vân nổi tản nhiệt, 700–800 chu kỳ sạc xả. Vừa khít hộc bình tiêu chuẩn của hầu hết xe máy điện Vespa, Xmen, Dibao, Yadea, DKBike.",
          "Passion Graphene King 6036.2AH: Dung lượng lên đến 36.2Ah, trọng lượng 9.72 kg/bình, vỏ xanh nõn chuối, ~1.500 chu kỳ sạc xả, quãng đường tăng khoảng 30%. Yêu cầu khoang bình rộng hơn loại 20–24Ah thông thường.",
        ],
      },
      {
        heading: "3. Địa hình Gia Lai, Kon Tum, Phú Yên nên chọn mã nào?",
        paragraphs: [
          "Không phải lúc nào bình dung lượng lớn hơn cũng lắp vừa xe của bạn. Trước khi chọn 6036.2AH, kỹ thuật viên cần đo kích thước lọt lòng của hộc chứa bình và kiểm tra công suất bộ sạc.",
          "Nếu xe dùng hộc phổ thông (Vespa, Xmen, Gogo) chạy đi học, đi làm 20–50 km/ngày: chọn Graphene King 6024AH là chuẩn nhất, vừa khít hộc, tải khỏe và bảo hành tới 20 tháng lỗi NSX / 10 tháng phồng. Nếu xe có khoang lớn, chạy giao hàng hoặc thường xuyên leo đèo dốc dài tại Pleiku – Kon Tum: 6036.2AH mang lại quãng đường và tuổi thọ vượt trội.",
        ],
      },
    ],
  },
  {
    slug: "passion-black-gold-4814ah-phu-hop-voi-loai-xe-dien-nao",
    title: "Passion Black Gold 4814AH phù hợp với loại xe điện nào?",
    category: "Hướng dẫn lắp đặt",
    publishedAt: "30/09/2026",
    readTime: "3 phút đọc",
    thumbnail: "/images/cuuhoi/blog-4814-xe-nao.jpg",
    excerpt:
      "Giải đáp chi tiết cách nhận biết xe đạp điện dùng bộ 4 bình 48V-14Ah, thông số 4.2kg/bình chuẩn của Passion Black Gold 4814AH và lưu ý kiểm tra sạc trước khi thay.",
    relatedProductSlugs: [
      "ac-quy-passion-black-gold-4814ah",
      "pin-lithium-phylion-4812d",
    ],
    sections: [
      {
        heading: "1. Thông số chuẩn của Passion Black Gold 4814AH",
        paragraphs: [
          "Mỗi bình Passion Black Gold 4814AH có điện áp danh định 12V, dung lượng thực ~14Ah, điện áp ngưỡng 10.5V và trọng lượng đạt chuẩn 4.2 kg/bình. Vỏ bình làm từ nhựa ABS nguyên sinh màu đen có các đường vân nổi giúp tản nhiệt tốt hơn khi sạc và vận hành.",
          "Khi ghép nối tiếp 4 bình sẽ tạo thành hệ thống 48V–14Ah, cho quãng đường trung bình 40–50 km mỗi lần sạc đầy tùy tải trọng và địa hình.",
        ],
      },
      {
        heading: "2. Danh sách các dòng xe điện lắp vừa 4814AH",
        paragraphs: [
          "4814AH được sản xuất theo kích thước chuẩn hộp bình nhỏ dành cho xe đạp điện có bàn đạp hoặc xe đạp điện cỡ nhỏ:",
        ],
        bullets: [
          "Xe đạp điện M133 / 133M (bản 4 bình nhỏ), Nijia, Cap-A, HKbike / Pega Zinger.",
          "Xe đạp điện Asama, Yamaha, Bridgestone, Honda A6, Sonsu, Hitasa dùng hộp 4 bình đứng dưới yên.",
          "Lưu ý phân biệt: Các mẫu 133S yên dài hoặc Vespa, Xmen dùng bình lớn 20Ah–22.3Ah (6.6kg/bình), không dùng chung cỡ nhỏ 4814AH.",
        ],
      },
      {
        heading: "3. Ba kiểm tra bắt buộc trước khi thay bình mới",
        paragraphs: [
          "Để bộ bình mới đạt trọn vẹn tuổi thọ và được hưởng đầy đủ bảo hành 13 tháng lỗi NSX / 7 tháng phồng bình, kỹ thuật viên của đại lý luôn thực hiện 3 bước: kiểm tra điện áp tự ngắt của bộ sạc (tránh sạc ngâm làm phồng bình mới), kiểm tra hộp bình xem có bị nứt thấm nước không, và siết chặt các đầu cốt tránh mô-ve phát nhiệt.",
        ],
      },
    ],
  },
  {
    slug: "phat-hien-mui-khet-khi-sac-xe-dien-can-xu-ly-the-nao",
    title: "Phát hiện mùi khét khi sạc xe điện, cần xử lý thế nào?",
    category: "An toàn sử dụng",
    publishedAt: "30/10/2026",
    readTime: "4 phút đọc",
    thumbnail: "/images/cuuhoi/blog-mui-khet.jpg",
    excerpt:
      "5 nguyên nhân phổ biến gây mùi khét khi cắm sạc xe điện và quy trình xử lý khẩn cấp từng bước để đảm bảo an toàn cháy nổ cho gia đình.",
    relatedProductSlugs: [
      "ac-quy-passion-black-gold-4822-3ah",
      "pin-lithium-phylion-4824",
    ],
    sections: [
      {
        heading: "1. Xử lý khẩn cấp ngay khi ngửi thấy mùi khét",
        paragraphs: [
          "Tuyệt đối không chủ quan chờ sạc đầy rồi mới rút. Khi phát hiện mùi nhựa cháy, mùi khét hoặc thấy vỏ cục sạc nóng bất thường, hãy thực hiện ngay theo thứ tự:",
        ],
        bullets: [
          "Bước 1: Ngắt aptomat khu vực hoặc rút phích cắm sạc ra khỏi ổ điện tường trước (đảm bảo tay khô, mang dép cách điện).",
          "Bước 2: Rút giắc cắm nối giữa bộ sạc và cổng sạc trên xe điện.",
          "Bước 3: Đưa xe ra khu vực thông thoáng, tránh xa vật dễ cháy; tuyệt đối không tạt nước nếu phát hiện tia lửa điện hoặc khói từ bình.",
          "Bước 4: Chờ xe và bộ sạc nguội hẳn rồi liên hệ kỹ thuật viên kiểm tra nguyên nhân trước khi cắm sạc lại.",
        ],
      },
      {
        heading: "2. 5 nguyên nhân hàng đầu gây mùi khét khi sạc",
        paragraphs: [
          "Từ thực tế bảo hành tại hệ thống đại lý Cửu Hội, mùi khét khi sạc thường xuất phát từ 5 nguyên nhân sau:",
        ],
        bullets: [
          "Linh kiện bên trong cục sạc bị chập tụ, nổ điện trở do sốc điện hoặc dùng sạc giá rẻ không rõ nguồn gốc.",
          "Quạt tản nhiệt của bộ sạc bị kẹt bụi, ngừng quay khiến mạch bên trong quá nhiệt.",
          "Đầu phích cắm hoặc cổng sạc trên xe bị lỏng, oxy hóa gây hiện tượng mô-ve đánh lửa làm chảy nhựa.",
          "Dùng sai bộ sạc (ví dụ lấy sạc 60V cắm cho xe 48V) làm ắc quy sôi dung dịch, phồng rộp nhanh chóng.",
          "Bình ắc quy đã quá cũ, chai phồng hoặc rò rỉ nội mạch.",
        ],
      },
      {
        heading: "3. Thói quen sạc đúng chuẩn chuyên gia Cửu Hội trên VTV",
        paragraphs: [
          "Với Ắc quy Cửu Hội chính hãng, người dùng không cần phải đợi kiệt sạch điện mới sạc; chỉ cần đi về để bình nguội khoảng 30 phút ở nơi thoáng mát rồi cắm sạc bằng bộ sạc chuẩn đúng điện áp và công suất. Hạn chế phủ áo mưa hay để vật cản che lỗ thoát gió của cục sạc.",
        ],
      },
    ],
  },
  {
    slug: "he-thong-quan-ly-pin-bms-la-gi-vi-sao-pin-lithium-phylion-can-bms",
    title: "Hệ thống quản lý pin BMS là gì? Vì sao Pin Lithium Phylion cần có BMS?",
    category: "Công nghệ Pin Lithium",
    publishedAt: "15/10/2026",
    readTime: "5 phút đọc",
    thumbnail: "/images/cuuhoi/blog-bms-phylion.jpg",
    excerpt:
      "BMS được ví như 'bộ não' bảo vệ từng cell pin Lithium khỏi quá sạc, quá nhiệt và đoản mạch — yếu tố tạo nên độ an toàn vượt trội của Pin Phylion chính ngạch.",
    relatedProductSlugs: [
      "pin-lithium-phylion-4812d",
      "pin-lithium-phylion-4824",
      "pin-lithium-phylion-7224",
    ],
    sections: [
      {
        heading: "1. BMS là gì?",
        paragraphs: [
          "BMS (Battery Management System — Hệ thống quản lý pin) là bảng mạch điện tử tích hợp bên trong mỗi khối Pin Lithium Phylion. Một pack pin xe điện được ghép từ hàng chục cell pin nhỏ; BMS đóng vai trò giám sát thời gian thực điện áp, dòng điện và nhiệt độ của từng chuỗi cell.",
        ],
      },
      {
        heading: "2. 5 chức năng bảo vệ sống còn của mạch BMS trên Pin Phylion",
        paragraphs: [
          "Khác với các khối pin tự chế giá rẻ dùng mạch kém chất lượng hoặc bỏ qua cảm biến nhiệt, Pin Lithium Phylion do Cửu Hội nhập khẩu chính ngạch sở hữu BMS đạt chuẩn công nghiệp với 5 lớp bảo vệ:",
        ],
        bullets: [
          "Chống quá sạc (Overcharge Protection): Tự động ngắt mạch khi cell chạm ngưỡng đầy, ngăn tình trạng phồng và mất ổn định nhiệt.",
          "Chống xả kiệt (Over-discharge Protection): Ngắt tải khi điện áp xuống ngưỡng an toàn, giúp cell pin không bị chết sớm.",
          "Chống quá dòng & đoản mạch: Lập tức đóng rơ-le bán dẫn khi xe chập dây hoặc tải vượt ngưỡng thiết kế (20A / 30A / 50A).",
          "Giám sát nhiệt độ đa điểm: Cảm biến nhiệt theo dõi trực tiếp lõi cell, tự ngắt nếu nhiệt độ tăng bất thường.",
          "Cân bằng cell (Cell Balancing): Giữ mức điện áp đồng đều giữa các nhóm cell để pack pin luôn đạt dung lượng tối đa sau hàng nghìn chu kỳ.",
        ],
      },
      {
        heading: "3. Lời khuyên khi chọn mua Pin Lithium cho xe điện",
        paragraphs: [
          "Hãy luôn chọn Pin Lithium nguyên khối có chứng nhận Cục Đăng Kiểm VN và phân phối chính hãng như Phylion (PSG) thay vì pin đóng thủ công không rõ nguồn gốc cell. Bạn có thể ghé 3 điểm kho Gia Lai, Kon Tum, Phú Yên để xem trực tiếp sản phẩm và nhận tư vấn lắp đặt an toàn.",
        ],
      },
    ],
  },
  {
    slug: "moi-thay-binh-ac-quy-nhung-xe-dien-van-nhanh-het-pin-nguyen-nhan",
    title: "Mới thay bình ắc quy nhưng xe điện vẫn nhanh hết pin: Đâu là nguyên nhân?",
    category: "Bắt bệnh xe điện",
    publishedAt: "20/10/2026",
    readTime: "4 phút đọc",
    thumbnail: "/images/cuuhoi/blog-nhanh-het-pin.jpg",
    excerpt:
      "Thay cả bộ bình mới nhưng xe chỉ đi được 15–20km đã tụt vạch? Rất nhiều trường hợp lỗi không nằm ở bình mà đến từ sạc, IC điều tốc, bó phanh hoặc dây nối.",
    relatedProductSlugs: [
      "ac-quy-passion-black-gold-4822-3ah",
      "ac-quy-passion-graphene-king-6024ah",
    ],
    sections: [
      {
        heading: "1. Đừng vội kết luận lỗi do bình mới",
        paragraphs: [
          "Một bộ ắc quy Passion chính hãng mới xuất kho đều có điện áp đồng đều và dung lượng đạt chuẩn nhà máy. Tuy nhiên, nếu hệ thống điện hoặc phần cơ khí trên xe gặp trục trặc, bộ bình mới sẽ phải gánh tải gấp đôi hoặc không bao giờ được nạp đầy 100%.",
        ],
      },
      {
        heading: "2. 5 nguyên nhân phổ biến khiến xe mới thay bình vẫn mau hết điện",
        paragraphs: [
          "Kỹ thuật viên nên kiểm tra lần lượt 5 hạng mục dưới đây:",
        ],
        bullets: [
          "Bộ sạc bị yếu hoặc báo xanh ảo: Cục sạc cũ giảm dòng nạp khiến đèn chuyển xanh khi bình mới chỉ nạp được 60–70% dung lượng.",
          "IC điều tốc lỗi hoặc rò điện: IC hỏng gây ăn dòng lớn ngay cả khi xe chạy ga nhẹ, làm bình tụt áp rất nhanh.",
          "Bó phanh, khô bạc đạn hoặc lốp quá non hơi: Ma sát cơ học làm động cơ phải kéo nặng liên tục, tốn thêm 25–40% điện năng.",
          "Dây nối bình và đầu cốt bị oxy hóa, lỏng lẻo: Tạo điện trở tiếp xúc lớn, sinh nhiệt hao phí ngay tại các mối nối.",
          "Mua phải bình giả, bình tồn kho lâu ngày hoặc trộn lẫn bình cũ với bình mới.",
        ],
      },
      {
        heading: "3. Cách xử lý triệt để tại đại lý Cửu Hội",
        paragraphs: [
          "Khi thay trọn bộ tại 3 điểm Gia Lai – Kon Tum – Phú Yên, kỹ thuật viên luôn đo đồng bộ áp từng bình trước khi lắp, kiểm tra độ lăn trơn của bánh xe, vệ sinh đầu nối và đo điện áp ra thực tế của cục sạc hoàn toàn miễn phí.",
        ],
      },
    ],
  },
  {
    slug: "nang-cap-ac-quy-xe-dien-len-pin-lithium-co-thuc-su-can-thiet",
    title: "Nâng cấp ắc quy xe điện lên Pin Lithium có thực sự cần thiết?",
    category: "So sánh & Nâng cấp",
    publishedAt: "02/11/2026",
    readTime: "5 phút đọc",
    thumbnail: "/images/cuuhoi/blog-nang-cap-lithium.jpg",
    excerpt:
      "Phân tích bài toán chi phí – trọng lượng – độ bền giữa Ắc quy axit-chì Passion và Pin Lithium Phylion để bạn chọn đúng theo nhu cầu sử dụng thực tế.",
    relatedProductSlugs: [
      "pin-lithium-phylion-4824",
      "pin-lithium-phylion-7224",
      "ac-quy-passion-graphene-king-6024ah",
    ],
    sections: [
      {
        heading: "1. Khi nào bạn NÊN nâng cấp lên Pin Lithium Phylion?",
        paragraphs: [
          "Pin Lithium không phải lựa chọn bắt buộc cho mọi người, nhưng sẽ cực kỳ đáng tiền nếu bạn thuộc một trong các nhóm nhu cầu sau:",
        ],
        bullets: [
          "Bạn sống tại chung cư, nhà trọ cần tháo pin xách tay lên phòng sạc (Pin Phylion 4812-D chỉ 4.7kg, 4824 chỉ 9.4kg).",
          "Phụ nữ, học sinh hoặc người lớn tuổi muốn xe nhẹ hơn 15–25kg để dắt xe và quay đầu dễ dàng.",
          "Người chạy xe điện tần suất cao mỗi ngày, muốn dùng bền 3–5 năm không phải thay bình liên tục sau mỗi 1.5–2 năm.",
        ],
      },
      {
        heading: "2. Khi nào Ắc quy axit-chì Passion vẫn là lựa chọn tối ưu hơn?",
        paragraphs: [
          "Nếu bạn ưu tiên chi phí đầu tư ban đầu thấp (chỉ từ 1.39 – 2.85 triệu/bộ chưa trừ bình cũ), có chỗ cắm sạc trực tiếp dưới sân nhà và nhu cầu đi 15–45 km/ngày, thì Ắc quy Passion Black Gold hoặc Graphene King vẫn là lựa chọn cực kỳ kinh tế, dễ thay thế và bảo hành phồng rõ ràng 7–10 tháng.",
        ],
      },
      {
        heading: "3. Lưu ý quan trọng khi chuyển đổi sang Pin Lithium",
        paragraphs: [
          "Khi nâng cấp lên Pin Lithium Phylion, cần thay đồng bộ sang bộ sạc chuyên dụng cho Lithium đúng điện áp (48V / 60V / 72V) và sử dụng giắc cắm chịu dòng cao. Đội ngũ kỹ thuật của đại lý sẽ khảo sát hộc xe, đổi bình chì cũ trừ tiền trực tiếp và căn chỉnh an toàn 100% trước khi bàn giao.",
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
