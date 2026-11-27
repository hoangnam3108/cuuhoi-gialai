import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { FloatingBar } from "@/components/FloatingBar";
import { AGENCY_CONFIG } from "@/config/agency";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${AGENCY_CONFIG.name} | Passion, Zman & Pin Lithium Phylion Chính Hãng`,
    template: `%s | ${AGENCY_CONFIG.shortName} Gia Lai - Kon Tum - Phú Yên`,
  },
  description:
    "Đại lý chính thức Ắc quy Cửu Hội khu vực Gia Lai, Kon Tum, Phú Yên. Phân phối Ắc quy Passion (Black Gold, Graphene King), Ắc quy Zman và Pin Lithium Phylion (PSG). Giao lắp tận nơi, thu bình cũ đổi mới, bảo hành phồng 7–10 tháng.",
  icons: {
    icon: "/images/cuuhoi/favicon-cuu-hoi.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <FloatingBar />
        </StoreProvider>
      </body>
    </html>
  );
}
