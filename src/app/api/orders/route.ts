import { NextResponse } from "next/server";

interface OrderItemPayload {
  productId?: string;
  name: string;
  modelCode?: string;
  purchaseMode?: string;
  quantity: number;
  tradeIn?: boolean;
  lineTotal: number;
}

interface OrderPayload {
  customerType: "retail" | "wholesale";
  province: string;
  fullName: string;
  phone: string;
  address?: string;
  vehicleModel?: string;
  shopName?: string;
  estimatedQuantity?: string;
  note?: string;
  paymentMethod?: "cod" | "vietqr";
  subtotal?: number;
  tradeInTotal?: number;
  grandTotal?: number;
  items?: OrderItemPayload[];
}

function generateOrderCode(type: "retail" | "wholesale"): string {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const rand = Math.floor(1000 + Math.random() * 9000);
  const prefix = type === "wholesale" ? "CHSI" : "CH";
  return `${prefix}-${yy}${mm}${dd}-${rand}`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as OrderPayload;

    if (!body.fullName?.trim() || !body.phone?.trim()) {
      return NextResponse.json(
        { ok: false, error: "Vui lòng nhập đầy đủ Họ tên và Số điện thoại." },
        { status: 400 }
      );
    }

    const customerType =
      body.customerType === "wholesale" ? "wholesale" : "retail";
    const orderCode = generateOrderCode(customerType);
    const createdAt = new Date().toISOString();

    const webhookResults: { telegram?: string; googleSheets?: string } = {};

    const lines = [
      `🔋 ĐƠN HÀNG MỚI [${orderCode}]`,
      `Loại: ${customerType === "wholesale" ? "ĐẠI LÝ / THỢ SỈ" : "KHÁCH LẺ GIAO LẮP"}`,
      `Khu vực: ${body.province}`,
      `Khách hàng: ${body.fullName} - ${body.phone}`,
      body.shopName ? `Cửa hàng/Tiệm: ${body.shopName}` : null,
      body.address ? `Địa chỉ: ${body.address}` : null,
      body.vehicleModel ? `Dòng xe: ${body.vehicleModel}` : null,
      body.estimatedQuantity ? `SL sỉ dự kiến: ${body.estimatedQuantity}` : null,
      body.paymentMethod
        ? `Thanh toán: ${body.paymentMethod === "vietqr" ? "Chuyển khoản VietQR" : "COD kiểm tra hàng"}`
        : null,
      body.items && body.items.length > 0
        ? `Sản phẩm:\n${body.items
            .map(
              (i) =>
                `- ${i.name} x${i.quantity}${i.tradeIn ? " (Đổi bình cũ)" : ""}`
            )
            .join("\n")}`
        : null,
      typeof body.grandTotal === "number" && body.grandTotal > 0
        ? `Tổng thanh toán: ${Math.round(body.grandTotal).toLocaleString("vi-VN")} đ`
        : null,
      body.note ? `Ghi chú: ${body.note}` : null,
    ].filter(Boolean);

    const summaryText = lines.join("\n");

    // Optional Telegram Webhook (configured via .env.local)
    const tgToken = process.env.TELEGRAM_BOT_TOKEN;
    const tgChatId = process.env.TELEGRAM_CHAT_ID;
    if (tgToken && tgChatId) {
      try {
        const res = await fetch(
          `https://api.telegram.org/bot${tgToken}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: tgChatId,
              text: summaryText,
            }),
          }
        );
        webhookResults.telegram = res.ok ? "sent" : `error_${res.status}`;
      } catch {
        webhookResults.telegram = "failed";
      }
    }

    // Optional Google Sheets Apps Script Webhook (configured via .env.local)
    const sheetsUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
    if (sheetsUrl) {
      try {
        const res = await fetch(sheetsUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            orderCode,
            createdAt,
            ...body,
          }),
        });
        webhookResults.googleSheets = res.ok ? "sent" : `error_${res.status}`;
      } catch {
        webhookResults.googleSheets = "failed";
      }
    }

    return NextResponse.json({
      ok: true,
      orderCode,
      createdAt,
      status: "Đã tiếp nhận — Đại lý đang liên hệ xác nhận",
      webhookResults,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Dữ liệu đơn hàng không hợp lệ." },
      { status: 400 }
    );
  }
}
