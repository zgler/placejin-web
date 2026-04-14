"use client";

import { motion } from "framer-motion";
import { GitCompareArrows, X, Check } from "lucide-react";

const rows = [
  {
    label: "콘텐츠 제작",
    them: "외주 작가 (의료 비전문)",
    us: "한의원 전문 마케터 직접 제작",
  },
  {
    label: "순위 분석",
    them: "수동 확인 (월 1회 보고)",
    us: "실시간 자동 분석 대시보드",
  },
  {
    label: "의료법 준수",
    them: "광고성 후기 위주 (리스크)",
    us: "정보 콘텐츠 중심 안전 전략",
  },
  {
    label: "운영 방식",
    them: "패키지 고정 (성과 무관)",
    us: "결과 기반 보장형",
  },
  {
    label: "한의원 이해도",
    them: "한방 용어·진료과목 이해 부족",
    us: "추나, 침구, 한약 등 전문 키워드 설계",
  },
  {
    label: "비용",
    them: "100~110만원/월",
    us: "72~75만원/월",
  },
];

export default function WhyUs() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#1a1208]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-amber-700/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-6">
            <GitCompareArrows className="w-4 h-4" />
            비교
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            일반 광고대행사와{" "}
            <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
              무엇이 다른가요?
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-white/5 backdrop-blur-lg border border-amber-700/15 rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="grid grid-cols-3 text-center text-sm font-semibold">
            <div className="px-4 py-5 text-slate-400">항목</div>
            <div className="px-4 py-5 text-slate-400">일반 광고대행사</div>
            <div className="px-4 py-5 bg-amber-600/15 border-b-2 border-amber-500 text-amber-300">
              플레이스 진
            </div>
          </div>

          {/* Rows */}
          {rows.map((r, i) => (
            <div
              key={r.label}
              className={`grid grid-cols-3 text-sm ${
                i !== rows.length - 1 ? "border-b border-white/5" : ""
              }`}
            >
              <div className="px-4 py-4 sm:px-6 font-medium text-white/80">{r.label}</div>
              <div className="px-4 py-4 sm:px-6 text-slate-500 flex items-start gap-2">
                <X className="w-4 h-4 text-red-400/60 shrink-0 mt-0.5" />
                <span>{r.them}</span>
              </div>
              <div className="px-4 py-4 sm:px-6 bg-amber-600/5 text-slate-200 flex items-start gap-2 font-medium">
                <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{r.us}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
