"use client";

// 진료 AI 에이전트는 별도 프로젝트에서 제작 중입니다.
// 이 페이지는 추후 통합 시 연동될 예정입니다.

import { useRouter } from "next/navigation";
import { ArrowLeft, Stethoscope } from "lucide-react";

export default function ChartPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-emerald-50/30 flex items-center justify-center">
      <div className="text-center">
        <Stethoscope className="w-12 h-12 text-slate-300 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-slate-800 mb-2">진료 AI 에이전트</h2>
        <p className="text-slate-400 text-sm mb-6">별도 프로젝트에서 제작 중입니다. 완성 시 이곳에 통합됩니다.</p>
        <button onClick={() => router.push("/")} className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
          <ArrowLeft className="w-4 h-4 inline mr-1" />
          대시보드로 돌아가기
        </button>
      </div>
    </div>
  );
}
