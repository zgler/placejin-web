import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "한의원 네이버 플레이스 상위노출 | 플레이스 진",
  description:
    "한의원 전문 네이버 플레이스 상위노출. 1페이지 진입 후 과금 · 성과 없으면 비용 없음. 추나요법, 침치료, 한약 키워드 최적화 + 실시간 순위 분석 대시보드.",
  openGraph: {
    title: "플레이스 진 — 한의원 네이버 플레이스 상위노출을 결과로 보장합니다",
    description:
      "1페이지 진입 전까지 비용 없음. 한의원 전문 콘텐츠 전략 + 실시간 데이터 분석 대시보드로 확실한 결과를 만듭니다.",
  },
};

export default function TopExposureLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
