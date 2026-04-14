"use client";

import { motion } from "framer-motion";
import { Monitor, CheckCircle2 } from "lucide-react";

const features = [
  "실시간 네이버 플레이스 순위 조회",
  "방문자 리뷰 / 블로그 리뷰 증감 추이",
  "경쟁 한의원 대비 포지셔닝 비교",
  "키워드별 노출 등급 분석",
];

export default function ProductDemo() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#140f06]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-amber-700/20 to-transparent" />
        <div className="absolute bottom-[10%] left-[10%] w-[40%] h-[40%] rounded-full bg-amber-800/8 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-6">
              <Monitor className="w-4 h-4" />
              전용 대시보드
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-6">
              우리 한의원 순위,
              <br />
              <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
                실시간으로 확인하세요
              </span>
            </h2>
            <p className="text-amber-200/50 text-base leading-relaxed mb-8">
              원장님도 대시보드에서 직접 순위 변화를 확인하실 수 있습니다. 매월 작업 보고서로 콘텐츠 작업 내역, 리뷰 현황, 순위를 투명하게 공유합니다.
            </p>

            <ul className="space-y-4">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300 text-sm">{f}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right: Dashboard wireframe */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative bg-white/5 backdrop-blur-lg border border-amber-700/15 rounded-3xl shadow-2xl p-6">
              {/* Top bar */}
              <div className="flex items-center gap-2 mb-5">
                <div className="w-3 h-3 rounded-full bg-red-400/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <div className="w-3 h-3 rounded-full bg-green-400/60" />
                <div className="ml-4 text-xs text-white/20">placejin.kr/dashboard</div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { label: "현재 순위", value: "3위", delta: "▲2", color: "text-green-400" },
                  { label: "노출 등급", value: "★★★★", delta: "", color: "text-amber-400" },
                  { label: "방문자 리뷰", value: "274", delta: "+12", color: "text-green-400" },
                ].map((s) => (
                  <div key={s.label} className="bg-white/5 border border-amber-700/10 rounded-xl p-3 text-center">
                    <div className="text-[10px] text-white/30 mb-1">{s.label}</div>
                    <div className={`text-lg font-bold ${s.color === "text-amber-400" ? "text-amber-400 text-sm" : "text-white"}`}>{s.value}</div>
                    {s.delta && <div className={`text-[11px] font-semibold ${s.color}`}>{s.delta}</div>}
                  </div>
                ))}
              </div>

              {/* Chart placeholder */}
              <div className="bg-white/[0.03] border border-white/5 rounded-xl p-4 mb-5">
                <div className="text-[10px] text-white/20 mb-3">순위 변화 추이</div>
                <div className="flex items-end gap-1.5 h-20">
                  {[60, 45, 50, 35, 25, 20, 15, 18, 12, 10, 8, 10].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-gradient-to-t from-amber-700/60 to-yellow-600/40"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>

              {/* Mini ranking table */}
              <div className="space-y-2">
                {[
                  { rank: 1, name: "예담한의원", grade: "★★★★★" },
                  { rank: 2, name: "소나무한의원", grade: "★★★★☆" },
                  { rank: 3, name: "우리한의원", grade: "★★★★☆", highlight: true },
                ].map((r) => (
                  <div
                    key={r.rank}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs ${
                      r.highlight ? "bg-amber-600/15 border border-amber-500/30" : "bg-white/[0.03] border border-white/5"
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      r.highlight ? "bg-amber-600 text-white" : "bg-white/10 text-white/40"
                    }`}>
                      {r.rank}
                    </span>
                    <span className={r.highlight ? "text-white font-semibold" : "text-white/50"}>
                      {r.name}
                    </span>
                    <span className={`ml-auto text-[10px] ${r.highlight ? "text-amber-400" : "text-white/30"}`}>
                      {r.grade}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-2/3 h-8 bg-amber-600/15 blur-2xl rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
