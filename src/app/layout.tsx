import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "WCAG 2.1 色彩對比度檢查工具",
  description:
    "免費的用戶端 WCAG 2.1 色彩對比度檢查工具，提供即時預覽、AA/AAA 結果，以及一鍵自動修正。",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-Hant">
      <body className="bg-slate-100 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
