"use client";

import { motion } from "framer-motion";
import { PenTool, Users, BarChart3, Zap } from "lucide-react";

const pillars = [
  {
    icon: PenTool,
    title: "한의원 특화 콘텐츠",
    desc: "추나요법, 침치료, 한약 등 한의원 키워드에 최적화된 의료법 준수 블로그 콘텐츠",
    color: "from-amber-600 to-yellow-600",
    glow: "bg-amber-600/20",
  },
  {
    icon: Users,
    title: "실유저 트래픽 유입",
    desc: "플레이스 점수 향상을 위한 실제 유저 유입 관리로 노출 순위 상승",
    color: "from-yellow-700 to-orange-600",
    glow: "bg-yellow-700/20",
  },
  {
    icon: BarChart3,
    title: "실시간 순위 분석",
    desc: "자체 대시보드로 순위·리뷰·경쟁 한의원 현황을 매일 모니터링",
    color: "from-orange-600 to-amber-600",
    glow: "bg-orange-600/20",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function ThreePillars() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#1a1208]">
        <div className="absolute top-[30%] left-[-10%] w-[40%] h-[40%] rounded-full bg-amber-800/10 blur-[100px]" />
        <div className="absolute bottom-[20%] right-[-5%] w-[30%] h-[30%] rounded-full bg-yellow-900/10 blur-[80px]" />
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
            <Zap className="w-4 h-4" />
            솔루션
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
            한의원 상위노출을 만드는{" "}
            <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
              3가지 핵심
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
          className="grid md:grid-cols-3 gap-6 mb-10"
        >
          {pillars.map((p) => (
            <motion.div key={p.title} variants={item} className="relative group">
              <div className="relative bg-white/5 backdrop-blur-lg border border-amber-700/15 rounded-3xl shadow-2xl p-8 h-full transition-all hover:bg-white/[0.08] hover:border-amber-600/30">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-6 shadow-lg`}>
                  <p.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{p.title}</h3>
                <p className="text-amber-200/50 text-sm leading-relaxed">{p.desc}</p>
              </div>
              <div className={`absolute -inset-1 ${p.glow} rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10`} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-gradient-to-r from-amber-700/10 to-yellow-800/10 backdrop-blur-md border border-amber-600/20 rounded-2xl p-6 text-center"
        >
          <p className="text-white font-semibold text-base sm:text-lg">
            일반 대행사는 한의원 특화 분석을 못 합니다.
            <br className="sm:hidden" />{" "}
            <span className="text-amber-400">
              플레이스 진은 자체 분석 시스템으로 매일 데이터를 추적합니다
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
