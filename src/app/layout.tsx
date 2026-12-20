import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "WCAG 2.1 Color Contrast Checker",
  description:
    "Free client-side WCAG 2.1 color contrast checker with live preview, AA/AAA results, and one-click auto-fix.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-100 text-slate-900 antialiased">{children}</body>
    </html>
  );
}
