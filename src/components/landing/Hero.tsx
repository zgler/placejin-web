"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown, Shield, Leaf, Activity } from "lucide-react";

const badges = [
  { icon: Shield, label: "의료법 준수 콘텐츠" },
  { icon: Leaf, label: "한의원 전문 마케팅" },
  { icon: Activity, label: "실시간 순위 분석" },
];

export default function Hero() {
  const scrollToContact = () => {
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Warm gradient background */}
      <div className="absolute inset-0 bg-[#1a1208]">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-amber-700/15 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-yellow-900/10 blur-[100px]" />
        <div className="absolute top-[40%] right-[20%] w-[30%] h-[30%] rounded-full bg-orange-800/8 blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Logo */}
            <div className="mb-8">
              <Image src="/logo2.png" alt="플레이스 진" width={320} height={90} className="h-16 sm:h-24 w-auto object-contain" />
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-8">
              {badges.map((b) => (
                <span
                  key={b.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-amber-900/30 backdrop-blur-md border border-amber-700/30 text-amber-200"
                >
                  <b.icon className="w-3.5 h-3.5 text-amber-400" />
                  {b.label}
                </span>
              ))}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight mb-6">
              우리 한의원,
              <br />
              네이버 플레이스{" "}
              <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
                1페이지 노출
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-amber-200/60 mb-10 leading-relaxed max-w-lg">
              상위노출 달성 후 과금 · 성과 없으면 비용 없음
              <br />
              <span className="text-amber-200/40 text-base">한의원 전문 플레이스 순위 관리 솔루션</span>
            </p>

            <button
              onClick={scrollToContact}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-700 to-yellow-700 text-white font-semibold text-base rounded-2xl hover:from-amber-600 hover:to-yellow-600 transition-all shadow-lg shadow-amber-800/30 hover:shadow-amber-700/50"
            >
              무료 순위 진단받기
              <ArrowDown className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
            </button>
          </motion.div>

          {/* Right: 한의원 검색 결과 목업 */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative bg-white/5 backdrop-blur-lg border border-amber-700/20 rounded-3xl shadow-2xl p-8 min-h-[400px] flex flex-col items-center justify-center">
              {/* Fake top bar */}
              <div className="absolute top-4 left-6 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <div className="w-3 h-3 rounded-full bg-green-400/60" />
              </div>

              {/* Mockup content */}
              <div className="w-full mt-6 space-y-4">
                {/* Search bar */}
                <div className="flex items-center gap-2 bg-white/5 rounded-xl px-4 py-3 border border-amber-700/20">
                  <div className="w-4 h-4 rounded-full bg-green-500/40" />
                  <span className="text-xs text-amber-200/40">중랑구 한의원</span>
                  <div className="ml-auto h-8 w-16 bg-amber-700/40 rounded-lg" />
                </div>
                {/* 순위 결과 */}
                {[
                  { rank: 1, name: "예담한의원", highlight: true },
                  { rank: 2, name: "소나무한의원", highlight: false },
                  { rank: 3, name: "경희한의원", highlight: false },
                  { rank: 4, name: "바른한의원", highlight: false },
                  { rank: 5, name: "하나한의원", highlight: false },
                ].map((item) => (
                  <div
                    key={item.rank}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 border ${
                      item.highlight
                        ? "bg-amber-600/15 border-amber-500/30"
                        : "bg-white/[0.03] border-white/5"
                    }`}
                  >
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                      item.highlight ? "bg-amber-600 text-white" : "bg-white/10 text-white/40"
                    }`}>
                      {item.rank}
                    </div>
                    <span className={`text-sm ${item.highlight ? "text-amber-200 font-semibold" : "text-white/40"}`}>
                      {item.name}
                    </span>
                    <div className="ml-auto flex gap-4">
                      <div className="h-3 w-10 rounded bg-white/10" />
                      {item.highlight && <span className="text-[10px] text-green-400/80">★★★★★</span>}
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-xs text-white/15 tracking-wider">
                Place Jin Dashboard Preview
              </p>
            </div>

            {/* Floating glow */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-12 bg-amber-700/15 blur-2xl rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
