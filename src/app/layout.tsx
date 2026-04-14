import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "플레이스 진 | 스마트 메디컬 랭킹 대시보드",
    template: "%s | 플레이스 진",
  },
  description: "한의원/병의원을 위한 네이버 플레이스 랭킹 분석 솔루션. 블로그 리뷰, 가속도, 트래픽 데이터로 경쟁사 대비 순위를 관리하세요.",
  keywords: ["네이버 플레이스", "병원 마케팅", "한의원 순위", "플레이스 랭킹", "의원 SEO", "블로그 리뷰 분석"],
  icons: {
    icon: "/logo-icon.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "플레이스 진 — 네이버 플레이스 순위를 데이터로 관리하세요",
    description: "블로그 리뷰 수, 증가 속도, 트래픽 유입까지. 경쟁 병원 대비 내 순위를 한눈에 파악하고, 마케팅 전략을 데이터로 세우세요.",
    type: "website",
    locale: "ko_KR",
    siteName: "플레이스 진",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://placejin.kr"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
