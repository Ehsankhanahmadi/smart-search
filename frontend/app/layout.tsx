import type { Metadata } from "next";
import "./globals.css";



export const metadata: Metadata = {
  title: "AutoFind | جستجوی هوشمند خودرو",
  description: "جستجو و مقایسه هوشمند خودرو",
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}