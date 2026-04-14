"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "효과가 없으면 비용은 어떻게 되나요?",
    a: "1페이지 진입이 이루어지지 않은 경우, 월 유지비는 청구되지 않습니다. 성과 기반으로 운영되며, 노출 성과가 확인된 이후에만 비용이 발생합니다.",
  },
  {
    q: "한의원도 의료법 위반 없이 마케팅이 가능한가요?",
    a: "네, 가능합니다. 저희는 과장 광고나 허위 후기 없이 정보 콘텐츠 중심의 안전한 전략을 사용합니다. 추나요법, 침치료 등 한의 진료에 대한 정보성 콘텐츠로 의료법을 준수하면서 노출 순위를 올립니다.",
  },
  {
    q: "추나요법, 침치료 등 세부 키워드도 가능한가요?",
    a: "물론입니다. 메인 키워드(예: 중랑구 한의원) 뿐 아니라 추나요법, 침치료, 교통사고 한의원, 다이어트 한약 등 세부 키워드까지 종합적으로 설계합니다. 메인 키워드 상승 시 연관 키워드도 함께 오르는 효과가 있습니다.",
  },
  {
    q: "네이버 키워드 광고와 병행해도 되나요?",
    a: "오히려 권장합니다. 네이버 키워드 광고는 상단 광고 영역, 플레이스 상위노출은 지도 아래 일반 노출 영역이므로 두 곳 모두 노출되면 시너지 효과가 발생합니다.",
  },
  {
    q: "작업 과정을 직접 확인할 수 있나요?",
    a: "플레이스 진 대시보드에서 실시간으로 순위 변화를 확인하실 수 있습니다. 매월 작업 보고서도 제공해 드리며, 콘텐츠 작업 내역, 리뷰 현황, 순위 변화 등을 투명하게 공유합니다.",
  },
  {
    q: "개원한 지 얼마 안 된 한의원도 가능한가요?",
    a: "네, 오히려 초기부터 플레이스 순위를 관리하면 효과가 더 빠릅니다. 기존 리뷰가 적더라도 콘텐츠 전략과 트래픽 유입으로 순위를 끌어올릴 수 있습니다.",
  },
];

function AccordionItem({ q, a, isOpen, toggle }: { q: string; a: string; isOpen: boolean; toggle: () => void }) {
  return (
    <div className="border-b border-white/5 last:border-0">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-white/[0.02] transition-colors"
      >
        <span className="text-sm sm:text-base font-semibold text-white">{q}</span>
        <ChevronDown
          className={`w-5 h-5 text-amber-400/60 shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm text-amber-200/50 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[#140f06]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-amber-700/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-6">
            <HelpCircle className="w-4 h-4" />
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">자주 묻는 질문</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-white/5 backdrop-blur-lg border border-amber-700/15 rounded-3xl shadow-2xl overflow-hidden"
        >
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              q={faq.q}
              a={faq.a}
              isOpen={openIndex === i}
              toggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
