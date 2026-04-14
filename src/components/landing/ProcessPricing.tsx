"use client";

import { motion } from "framer-motion";
import { Route, Search, Settings, PenTool, Trophy, Sparkles } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "무료 진단",
    desc: "현재 순위·경쟁도·키워드 분석 (플레이스 진 대시보드로 즉시 확인)",
  },
  {
    icon: Settings,
    title: "초기 셋업 (1개월)",
    desc: "한의원 플레이스 세팅, 추나·침구·한약 키워드 구조 설계",
  },
  {
    icon: PenTool,
    title: "본작업 (2~4주)",
    desc: "한의원 특화 블로그 콘텐츠 + 영수증 리뷰 + 실유저 유입",
  },
  {
    icon: Trophy,
    title: "1페이지 진입",
    desc: "목표 달성 후 순위 유지 관리 시작",
  },
];

export default function ProcessPricing() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#1a1208]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-amber-700/20 to-transparent" />
        <div className="absolute bottom-[10%] left-[5%] w-[40%] h-[40%] rounded-full bg-amber-800/8 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-6">
            <Route className="w-4 h-4" />
            진행 방식 & 가격
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
            간단한 프로세스,{" "}
            <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
              확실한 결과
            </span>
          </h2>
        </motion.div>

        {/* Process Timeline */}
        <div className="relative max-w-3xl mx-auto mb-20">
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-amber-500/50 via-amber-500/20 to-transparent" />

          <div className="space-y-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-5 sm:gap-6 relative"
              >
                <div className="shrink-0 relative z-10">
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center shadow-lg ${
                    i === steps.length - 1
                      ? "bg-gradient-to-br from-amber-600 to-yellow-600 shadow-amber-600/25"
                      : "bg-white/10 backdrop-blur-md border border-amber-700/20"
                  }`}>
                    <s.icon className={`w-6 h-6 ${i === steps.length - 1 ? "text-white" : "text-amber-400"}`} />
                  </div>
                </div>

                <div className="pt-2 sm:pt-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-mono text-amber-400/60">STEP {i + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{s.title}</h3>
                  <p className="text-sm text-amber-200/50">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Pricing Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Card 1 */}
            <div className="bg-white/5 backdrop-blur-lg border border-amber-700/15 rounded-3xl shadow-2xl p-8">
              <h3 className="text-lg font-bold text-white mb-2">기본 계약</h3>
              <p className="text-sm text-amber-200/40 mb-6">목표순위 진입일로부터 3개월</p>

              <ul className="space-y-3 mb-8 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>초기 작업비: 월 유지비의 50% (최초 1회)</span>
                </li>
                <li className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>월 유지비: 키워드 경쟁도에 따라 책정</span>
                </li>
                <li className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>1페이지 진입 시점부터 매월 정기 청구</span>
                </li>
              </ul>

              <div className="bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-3 text-center">
                <p className="text-green-400 text-sm font-semibold">1페이지 진입 전까지 유지비 미청구</p>
                <p className="text-green-400/60 text-xs mt-0.5">성과 보장형</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="relative bg-white/5 backdrop-blur-lg border border-amber-500/30 rounded-3xl shadow-2xl p-8">
              <div className="absolute -top-3 right-6 px-4 py-1 bg-gradient-to-r from-amber-700 to-yellow-700 rounded-full text-xs font-semibold text-white shadow-lg">
                추천
              </div>

              <h3 className="text-lg font-bold text-white mb-2">1년 계약 및 선납</h3>
              <p className="text-sm text-amber-200/40 mb-6">목표순위 진입일로부터 1년</p>

              <ul className="space-y-3 mb-8 text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>1페이지 진입 시점 기준일에 1년치 선납</span>
                </li>
                <li className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>초기 작업비를 제외한 총 유지비의 <strong className="text-white">5% 할인</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>무료 진단 후 정확한 금액 안내</span>
                </li>
              </ul>

              <div className="bg-amber-600/10 border border-amber-500/20 rounded-xl px-4 py-3 text-center">
                <p className="text-amber-400 text-sm font-semibold">장기 계약 시 유지비 5% 할인 혜택</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
