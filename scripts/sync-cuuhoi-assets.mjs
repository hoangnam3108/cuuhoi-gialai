import fs from "node:fs";
import path from "node:path";

const OUTPUT_DIR = path.resolve(process.cwd(), "public/images/cuuhoi");

const ASSETS = [
  // Brand logos
  {
    file: "logo-cuu-hoi.png",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/09/logo-cuu-hoi-vang.png",
  },
  {
    file: "logo-cuu-hoi-moi.png",
    url: "https://cuuhoi.vn/wp-content/uploads/2026/10/logo-moi-cong-ty-cuu-hoi.png",
  },
  {
    file: "logo-passion.png",
    url: "https://cuuhoi.vn/wp-content/uploads/2026/10/screenshot_1792723444-removebg-preview.png",
  },
  {
    file: "favicon-cuu-hoi.png",
    url: "https://cuuhoi.vn/wp-content/uploads/2025/06/cropped-Untitled-3-1-270x270.png",
  },

  // Banners & Trust / Media
  {
    file: "banner-passion-main.png",
    url: "https://cuuhoi.vn/wp-content/uploads/2024/05/Ac-quy-Passion-Ac-quy-danh-cho-xe-dien-1024x453.png",
  },
  {
    file: "banner-bo-passion.png",
    url: "https://cuuhoi.vn/wp-content/uploads/2024/05/Bo-ac-quy-Passion-Ac-quy-danh-cho-xe-dien-2048x906.png",
  },
  {
    file: "media-vtv.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/VTV-BAO.jpg",
  },
  {
    file: "media-phylion-event.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/12/Hanh-trinh-20-nam-Phylion.jpg",
  },
  {
    file: "media-phylion-ceremony.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/12/Le-ky-niem-20-nam-thanh-lap-Cong-ty-Pin-Phylion.jpg",
  },
  {
    file: "trust-robot-line.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/day-chuyen-san-xuat-ac-quy-cuu-hoi.jpg",
  },
  {
    file: "trust-abs-plastic.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/nhua-nguyen-sinh-nguyen-lieu-san-xuat-ac-quy-cuu-hoi.jpg",
  },
  {
    file: "trust-dang-kiem.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/f4e54271a564763a2f75-2.jpg",
  },
  {
    file: "trust-phylion-factory.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2025/09/nha-may-san-xuat-pin-phylion.jpg",
  },

  // Passion Products
  {
    file: "passion-4822-3ah-1.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/ac-quy-passion-black-gold-4822.3AH-chinh-hang.jpg",
  },
  {
    file: "passion-4822-3ah-2.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/ac-quy-passion-black-gold-4822.3AH-an-toan-cho-xe-dien.jpg",
  },
  {
    file: "passion-4822-3ah-3.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/ac-quy-passion-black-gold-4822.3AH-cho-xe-may-dien.jpg",
  },
  {
    file: "passion-6024ah-1.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/ac-quy-passion-graphene-king-6024ah-nhap-khau.jpg",
  },
  {
    file: "passion-6024ah-2.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/ac-quy-passion-graphene-king-6024ah-chinh-hang.jpg",
  },
  {
    file: "passion-6024ah-3.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/binh-ac-quy-passion-graphene-king-6024ah-cho-xe-dien.jpg",
  },
  {
    file: "passion-6036-2ah-1.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2024/04/ac-quy-passion-graphene-king-6036.2AH-cho-xe-may-dien.jpg",
  },
  {
    file: "passion-6036-2ah-2.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2024/04/ac-quy-passion-graphene-king-6036.2AH-chinh-hang.jpg",
  },
  {
    file: "passion-6036-2ah-3.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2024/04/binh-ac-quy-passion-graphene-king-6036.2AH-chinh-hang.jpg",
  },
  {
    file: "passion-4814ah-1.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/ac-quy-passion-black-gold-4814AH-cho-xe-dap-dien-3.jpg",
  },
  {
    file: "passion-4814ah-2.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/ac-quy-passion-black-gold-4814AH-nhap-khau.jpg",
  },
  {
    file: "passion-4814ah-3.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/ac-quy-passion-black-gold-4814AH-chinh-hang.jpg",
  },

  // Pin Lithium Phylion Products
  {
    file: "phylion-4812d-1.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/Pin-Lithium-Phylion-4812-D-chinh-hang.jpg",
  },
  {
    file: "phylion-4812d-2.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/Pin-Phylion-4812-D-cho-xe-dien-chinh-hang.jpg",
  },
  {
    file: "phylion-4812e-1.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2025/12/Pin-Phylion-4812-E-cho-xe-dien.jpg",
  },
  {
    file: "phylion-4812e-2.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2025/12/Pin-Phylion-4812-E-cho-xe-dap-dien.jpg",
  },
  {
    file: "phylion-4820c-1.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2025/12/Pin-Phylion-4820-C-cho-xe-may-dien.jpg",
  },
  {
    file: "phylion-4820c-2.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2025/12/Pin-Phylion-4820-C-cho-xe-may-dien-chinh-hang.jpg",
  },
  {
    file: "phylion-4824-1.png",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/4824.png",
  },
  {
    file: "phylion-4824-2.png",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/4824-3.png",
  },
  {
    file: "phylion-6030-1.png",
    url: "https://cuuhoi.vn/wp-content/uploads/2025/12/6030.png",
  },
  {
    file: "phylion-6425-1.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2025/09/pin-phylion-6425-chinh-hang.jpg",
  },
  {
    file: "phylion-6425-2.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2025/09/mua-pin-phylion-6425-chinh-hang-1.jpg",
  },
  {
    file: "phylion-7224-1.png",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/7224-4.png",
  },
  {
    file: "phylion-7224-2.png",
    url: "https://cuuhoi.vn/wp-content/uploads/2023/08/7224-3.png",
  },
  {
    file: "phylion-7625-1.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2025/09/pin-phylion-76v25ah-cho-xe-may-dien.jpg",
  },
  {
    file: "phylion-7625-2.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2025/09/pin-phylion-76v25ah-cho-xe-may-dien-chinh-hang.jpg",
  },

  // Zman Products
  {
    file: "zman-4812ah-1.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2026/01/ac-quy-zman-4812AH-cho-xe-dap-dien.jpg",
  },
  {
    file: "zman-4812ah-2.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2026/01/ac-quy-zman-4812AH-nhap-khau-chinh-hang.jpg",
  },
  {
    file: "zman-4820ah-1.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2026/01/ac-quy-zman-4820AH-cho-xe-dap-dien.jpg",
  },
  {
    file: "zman-4820ah-2.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2026/01/ac-quy-zman-4820AH-nhap-khau-chinh-hang.jpg",
  },
  {
    file: "zman-32ah-1.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2026/01/ac-quy-xe-dien-zman-32AH-nhap-khau.jpg",
  },
  {
    file: "zman-39ah-1.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2026/01/ac-quy-zman-39AH-xe-dien-nhap-khau-chinh-hang.jpg",
  },

  // Handbook / Blog Thumbnails
  {
    file: "blog-6024-vs-6036.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2026/10/6024ah-hay-6030.2ah.jpg",
  },
  {
    file: "blog-4814-xe-nao.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2026/09/ac-quy-passion-4814AH-phu-hop-voi-loai-xe-dien-nao-1.jpg",
  },
  {
    file: "blog-mui-khet.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2026/11/sac-xe-dien-khet.jpg",
  },
  {
    file: "blog-bms-phylion.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2026/11/he-thong-quan-ly-bms.jpg",
  },
  {
    file: "blog-nhanh-het-pin.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2026/11/moi-thay-binh-ac-quy-nhung-nhanh-het-pin.jpg",
  },
  {
    file: "blog-nang-cap-lithium.jpg",
    url: "https://cuuhoi.vn/wp-content/uploads/2026/11/nang-cap-ac-quy-xe-dien.jpg",
  },
];

async function downloadFile(url, dest) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
        Referer: "https://cuuhoi.vn/",
        Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const contentType = res.headers.get("content-type") || "";
    if (!contentType.startsWith("image/")) {
      throw new Error(`Invalid content-type: ${contentType}`);
    }
    const buffer = Buffer.from(await res.arrayBuffer());
    if (buffer.length < 512) {
      throw new Error(`File too small (${buffer.length} bytes)`);
    }
    fs.writeFileSync(dest, buffer);
    return { ok: true, size: buffer.length };
  } finally {
    clearTimeout(timeout);
  }
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const results = [];
  let success = 0;
  let failed = 0;

  const CONCURRENCY = 6;
  const queue = [...ASSETS];

  async function worker() {
    while (queue.length > 0) {
      const item = queue.shift();
      if (!item) break;
      const dest = path.join(OUTPUT_DIR, item.file);
      try {
        const res = await downloadFile(item.url, dest);
        success++;
        results.push({ file: item.file, ok: true, size: res.size });
        console.log(`✓ ${item.file} (${(res.size / 1024).toFixed(1)} KB)`);
      } catch (err) {
        failed++;
        results.push({ file: item.file, ok: false, error: err.message });
        console.warn(`✗ ${item.file}: ${err.message}`);
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));

  const manifestPath = path.join(OUTPUT_DIR, "manifest.json");
  fs.writeFileSync(
    manifestPath,
    JSON.stringify(
      {
        syncedAt: new Date().toISOString(),
        total: ASSETS.length,
        success,
        failed,
        files: results,
      },
      null,
      2
    )
  );

  console.log(`\nHoàn tất đồng bộ: ${success}/${ASSETS.length} ảnh tải thành công (${failed} lỗi).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
