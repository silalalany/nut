import type { Metadata, Viewport } from "next";
import { Mali, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const display = Mali({
  variable: "--font-mali",
  subsets: ["thai", "latin"],
  weight: ["500", "700"],
});

const body = Noto_Sans_Thai({
  variable: "--font-noto-thai",
  subsets: ["thai", "latin"],
});

export const metadata: Metadata = {
  title: "มีเซอร์ไพรส์ 🎁",
  description: "แพลนคืนวันเกิด + เคาท์ดาวน์ 31 ธันวาคม",
};

export const viewport: Viewport = {
  themeColor: "#0b1026",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#0b1026] font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
