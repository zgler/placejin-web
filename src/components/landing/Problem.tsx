"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Eye, EyeOff, Megaphone } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Problem() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#140f06]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-amber-700/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-medium mb-6">
            <AlertTriangle className="w-4 h-4" />
            문제 인식
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
            플레이스 5위 안에 못 들면,
            <br />
            <span className="text-red-400">환자는 우리 한의원을 모릅니다</span>
          </h2>
          <p className="text-lg text-amber-200/50 max-w-2xl mx-auto">
            블로그를 써도, 리뷰가 많아도, 순위가 안 오르는 이유가 있습니다
          </p>
        </motion.div>

        {/* Naver 검색 결과 일러스트 */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-white/5 backdrop-blur-lg border border-amber-700/15 rounded-3xl shadow-2xl p-6 sm:p-8">
            {/* 네이버 검색 헤더 */}
            <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/5">
              <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400 text-xs font-bold">N</div>
              <div className="flex-1 bg-white/5 rounded-full px-4 py-2">
                <span className="text-sm text-white/40">중랑구 한의원</span>
              </div>
            </div>

            {/* 플레이스 탭 */}
            <div className="flex items-center gap-3 mb-5 pb-3 border-b border-white/5">
              <span className="text-xs font-semibold text-amber-400 border-b-2 border-amber-400 pb-2">플레이스</span>
            </div>

            {/* 지도 영역 */}
            <div className="bg-white/[0.03] border border-white/5 rounded-xl p-3 mb-5 flex items-center justify-center h-20">
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-green-500/30" />
                <div className="w-3 h-3 rounded-full bg-green-500/30" />
                <div className="w-3 h-3 rounded-full bg-amber-500/30" />
                <div className="w-3 h-3 rounded-full bg-amber-500/30" />
              </div>
              <span className="ml-4 text-[10px] text-white/15">지도</span>
            </div>

            {/* 광고 업체 */}
            <div className="mb-3">
              <div className="flex items-center gap-1.5 mb-2 px-1">
                <Megaphone className="w-3 h-3 text-yellow-500/60" />
                <span className="text-[10px] text-yellow-500/60 font-medium">광고</span>
              </div>
              <div className="space-y-1.5">
                {["A한의원", "B한의원", "C한의원"].map((name) => (
                  <div key={name} className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-yellow-500/[0.03] border border-yellow-500/10">
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-yellow-500/10 text-yellow-500/50 font-medium shrink-0">광고</span>
                    <span className="text-xs text-white/40 truncate">{name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 1~5위 노출 영역 */}
            <div className="mb-4">
              <div className="flex items-center gap-1.5 mb-2 px-1">
                <Eye className="w-3 h-3 text-green-400/60" />
                <span className="text-[10px] text-green-400/60 font-medium">1페이지 노출 (5개)</span>
              </div>
              <div className="space-y-1.5">
                {[
                  { rank: 1, name: "예담한의원", reviews: "방문자 리뷰 345 · 블로그 리뷰 1,524" },
                  { rank: 2, name: "소나무한의원", reviews: "방문자 리뷰 228 · 블로그 리뷰 1,371" },
                  { rank: 3, name: "경희한의원", reviews: "방문자 리뷰 694 · 블로그 리뷰 1,236" },
                  { rank: 4, name: "바른한의원", reviews: "방문자 리뷰 447 · 블로그 리뷰 199" },
                  { rank: 5, name: "하나한의원", reviews: "방문자 리뷰 274 · 블로그 리뷰 158" },
                ].map((item) => (
                  <div key={item.rank} className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/5">
                    <Eye className="w-3.5 h-3.5 text-green-400/70 shrink-0" />
                    <span className="text-xs font-bold text-green-400/80 w-5 shrink-0">{item.rank}위</span>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-semibold text-white/70 block truncate">{item.name}</span>
                      <span className="text-[10px] text-white/25 block truncate">{item.reviews}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 더보기 구분선 */}
            <div className="flex items-center gap-3 px-4 py-3 mb-4 rounded-xl bg-red-500/5 border border-red-500/10">
              <div className="h-px flex-1 bg-red-500/20" />
              <span className="text-xs text-red-400 font-medium whitespace-nowrap">대부분의 환자는 여기까지만 봅니다</span>
              <div className="h-px flex-1 bg-red-500/20" />
            </div>

            {/* 6위~ 노출 안 됨 */}
            <div className="space-y-1.5 opacity-40">
              {[6, 7, 8, 9, 10].map((rank) => (
                <div key={rank} className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white/[0.02] border border-white/[0.03]">
                  <EyeOff className="w-3.5 h-3.5 text-red-400/50 shrink-0" />
                  <span className="text-xs font-bold text-white/25 w-5 shrink-0">{rank}위</span>
                  <div className="h-2 rounded bg-white/5 flex-1" style={{ maxWidth: `${130 - rank * 6}px` }} />
                  <span className="text-[10px] text-red-400/40 whitespace-nowrap">2페이지 — 노출 안 됨</span>
                </div>
              ))}
            </div>
          </div>

          {/* 역설 카드 */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.3 } } }}
            className="mt-8 bg-white/5 backdrop-blur-md border border-amber-500/20 rounded-2xl p-6 text-center"
          >
            <p className="text-amber-400 font-semibold text-sm mb-2">원장님, 혹시 이런 상황이신가요?</p>
            <p className="text-slate-300 text-sm leading-relaxed">
              영수증 리뷰 150개, 블로그 리뷰 30개… 그런데 순위는 17위?
              <br />
              <span className="text-white font-medium">리뷰 수만으로는 순위가 결정되지 않습니다.</span>{" "}
              트래픽 유입, 콘텐츠 품질, 노출 점수가 함께 작용합니다.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
