"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";

const concerns = [
  "순위가 안 올라요",
  "리뷰는 많은데 효과 없어요",
  "개원 초기라 환자가 적어요",
  "광고비 대비 효율이 낮아요",
  "기타",
];

export default function ContactCTA() {
  const [formData, setFormData] = useState({
    hospitalName: "",
    keyword: "",
    contact: "",
    concern: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001"}/api/notification/consultation`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        },
      );
      const data = await res.json();
      if (data.ok) {
        setSubmitted(true);
      } else {
        alert(data.error ?? "신청 중 오류가 발생했습니다. 다시 시도해주세요.");
      }
    } catch {
      alert("서버 연결에 실패했습니다. 잠시 후 다시 시도해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-form" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#140f06] via-[#1a1208] to-[#140f06]">
        <div className="absolute top-[20%] left-[20%] w-[40%] h-[40%] rounded-full bg-amber-800/10 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-yellow-900/10 blur-[100px]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-amber-700/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            무료 진단
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-4">
            우리 한의원의
            <br />
            <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
              현재 순위를 무료로 확인하세요
            </span>
          </h2>
          <p className="text-amber-200/50 text-base">
            한의원명과 키워드만 입력하면, 현재 순위와 경쟁 분석 리포트를 무료로 보내드립니다
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {submitted ? (
            <div className="bg-white/5 backdrop-blur-lg border border-amber-700/15 rounded-3xl shadow-2xl p-10 text-center">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-amber-500/15 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">신청이 완료되었습니다!</h3>
              <p className="text-amber-200/60 text-sm leading-relaxed">
                영업일 기준 1일 이내로<br />분석 결과를 보내드리겠습니다.
              </p>
              <button
                onClick={() => { setSubmitted(false); setFormData({ hospitalName: "", keyword: "", contact: "", concern: "" }); }}
                className="mt-6 px-6 py-2.5 border border-amber-700/30 text-amber-300 text-sm rounded-xl hover:bg-amber-700/10 transition-all"
              >
                추가 신청하기
              </button>
            </div>
          ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white/5 backdrop-blur-lg border border-amber-700/15 rounded-3xl shadow-2xl p-8 space-y-5"
          >
            {/* 한의원명 */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                한의원명 <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="hospitalName"
                value={formData.hospitalName}
                onChange={handleChange}
                placeholder="예: 예담한의원"
                required
                className="w-full px-4 py-3 bg-white/5 border border-amber-700/20 rounded-xl text-white text-sm placeholder:text-slate-600 outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all"
              />
            </div>

            {/* 대표 키워드 */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                대표 키워드 <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="keyword"
                value={formData.keyword}
                onChange={handleChange}
                placeholder="예: 중랑구 한의원"
                required
                className="w-full px-4 py-3 bg-white/5 border border-amber-700/20 rounded-xl text-white text-sm placeholder:text-slate-600 outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all"
              />
            </div>

            {/* 연락처 */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                연락처 <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                placeholder="전화번호 또는 카카오톡 ID"
                required
                className="w-full px-4 py-3 bg-white/5 border border-amber-700/20 rounded-xl text-white text-sm placeholder:text-slate-600 outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all"
              />
            </div>

            {/* 현재 고민 */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                현재 고민 <span className="text-slate-500">(선택)</span>
              </label>
              <select
                name="concern"
                value={formData.concern}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-white/5 border border-amber-700/20 rounded-xl text-white text-sm outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30 transition-all appearance-none"
              >
                <option value="" className="bg-slate-900">선택해주세요</option>
                {concerns.map((c) => (
                  <option key={c} value={c} className="bg-slate-900">{c}</option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-700 to-yellow-700 text-white font-semibold text-base rounded-2xl hover:from-amber-600 hover:to-yellow-600 transition-all shadow-lg shadow-amber-800/25 hover:shadow-amber-700/40 mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  전송 중...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  무료 순위 진단 신청
                </>
              )}
            </button>

            <p className="text-center text-xs text-amber-200/30 mt-3">
              영업일 기준 1일 이내 분석 결과를 보내드립니다
            </p>
          </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
