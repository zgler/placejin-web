"use client";

import { motion } from "framer-motion";
import { Share2, TrendingUp } from "lucide-react";

const subKeywords = [
  { label: "중랑구 추나요법", rank: "현재 12위", color: "from-amber-600 to-yellow-600" },
  { label: "중랑구 침치료", rank: "현재 7위", color: "from-yellow-700 to-orange-600" },
  { label: "중랑구 교통사고 한의원", rank: "현재 15위", color: "from-orange-600 to-amber-600" },
];

export default function RippleEffect() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#140f06]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-amber-700/20 to-transparent" />
        <div className="absolute top-[40%] right-[-5%] w-[35%] h-[35%] rounded-full bg-amber-800/8 blur-[100px]" />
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
            <Share2 className="w-4 h-4" />
            확장 효과
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-6">
            하나의 키워드가{" "}
            <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
              전체 순위를 올립니다
            </span>
          </h2>
          <p className="text-lg text-amber-200/50 max-w-2xl mx-auto">
            플레이스 노출 점수는 누적 적용되므로, 메인 키워드의 상승이 모든 연관 키워드에 영향을 줍니다.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-col items-center"
        >
          {/* Center node */}
          <div className="relative mb-8">
            <div className="bg-gradient-to-br from-amber-700 to-yellow-700 rounded-2xl px-8 py-5 shadow-lg shadow-amber-800/25 text-center">
              <div className="text-xs text-amber-200/80 mb-1">메인 키워드</div>
              <div className="text-lg font-bold text-white">중랑구 한의원</div>
            </div>
            <div className="absolute inset-0 -m-3 rounded-3xl border-2 border-amber-500/20 animate-ping" style={{ animationDuration: "3s" }} />
            <div className="absolute inset-0 -m-6 rounded-3xl border border-amber-500/10 animate-ping" style={{ animationDuration: "4s" }} />
          </div>

          {/* Arrow */}
          <div className="flex flex-col items-center gap-1 mb-8">
            <div className="w-px h-8 bg-gradient-to-b from-amber-500/50 to-transparent" />
            <TrendingUp className="w-5 h-5 text-amber-400" />
            <span className="text-xs text-amber-200/40">연관 키워드 순위 동반 상승</span>
            <div className="w-px h-8 bg-gradient-to-b from-transparent to-amber-500/50" />
          </div>

          {/* Sub keyword cards */}
          <div className="grid sm:grid-cols-3 gap-4 w-full max-w-3xl">
            {subKeywords.map((kw, i) => (
              <motion.div
                key={kw.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="bg-white/5 backdrop-blur-lg border border-amber-700/15 rounded-2xl shadow-2xl p-5 text-center"
              >
                <div className={`w-10 h-10 mx-auto mb-3 rounded-xl bg-gradient-to-br ${kw.color} flex items-center justify-center`}>
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <div className="text-sm font-semibold text-white mb-1">{kw.label}</div>
                <div className="text-xs text-amber-200/40">{kw.rank}</div>
                <div className="mt-2 text-[11px] text-green-400 font-medium">순위 상승 기대</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
