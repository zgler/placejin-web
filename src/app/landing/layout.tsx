import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "한의원/병의원 네이버 플레이스 랭킹 분석",
  description:
    "블로그 리뷰 수, 증가 속도, 트래픽 유입까지. 경쟁 병원 대비 내 순위를 한눈에 파악하고, 마케팅 전략을 데이터로 세우세요. 14일 무료 체험.",
  openGraph: {
    title: "플레이스 진 — 네이버 플레이스 순위를 데이터로 관리하세요",
    description:
      "한의원·병의원 전용 스마트 랭킹 솔루션. 블로그 리뷰 분석, 경쟁사 비교, 키워드 트래킹을 하나의 대시보드에서.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "플레이스 진",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: "한의원/병의원을 위한 네이버 플레이스 랭킹 분석 솔루션",
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "99000",
    highPrice: "499000",
    priceCurrency: "KRW",
    offerCount: 3,
  },
};

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
