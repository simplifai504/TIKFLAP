import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "抖创利 / DouGain - Douyin Creator Token Platform",
  description: "连接您的抖音创作者代币。在 BNB 链上通过流量变现，一站式完成验证、领取和结算。",
  keywords: ["douyin", "tiktok", "bnb", "flap", "blockchain", "creator", "抖音", "抖创利"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
