"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  BarChart3, TrendingUp, Search, Shield, Zap, Crown, Building2,
  Check, ArrowRight, ChevronRight, Star, Activity, Target
} from "lucide-react";

const FEATURES = [
  {
    icon: BarChart3,
    title: "실시간 랭킹 모니터링",
    desc: "네이버 플레이스에서 내 병원의 순위를 매일 자동으로 추적합니다.",
    color: "blue",
  },
  {
    icon: TrendingUp,
    title: "블로그 리뷰 가속도 분석",
    desc: "30일간 블로그 리뷰 증가 속도를 측정하여 마케팅 효과를 수치로 확인합니다.",
    color: "emerald",
  },
  {
    icon: Target,
    title: "경쟁사 비교 분석",
    desc: "같은 지역 경쟁 병원과의 점수를 한눈에 비교하고 전략을 세울 수 있습니다.",
    color: "orange",
  },
  {
    icon: Activity,
    title: "트래픽 유입 추정",
    desc: "검색량 대비 유입 트래픽을 추정하여 노출 효과를 정량적으로 파악합니다.",
    color: "purple",
  },
  {
    icon: Search,
    title: "키워드별 순위 추적",
    desc: "여러 검색 키워드에 대해 각각의 랭킹 변화를 모니터링합니다.",
    color: "pink",
  },
  {
    icon: Zap,
    title: "데이터 기반 의사결정",
    desc: "감이 아닌 데이터로 마케팅 예산을 어디에 투자할지 결정하세요.",
    color: "amber",
  },
];

const HIGHLIGHTS = [
  "키워드 무제한 트래킹",
  "경쟁사 비교 분석",
  "실시간 순위 모니터링",
  "블로그/방문자 리뷰 분석",
  "키워드별 순위 매트릭스",
  "업체 상세 분석 리포트",
];

const TESTIMONIALS = [
  {
    quote: "블로그 마케팅 비용 대비 효과를 처음으로 숫자로 확인할 수 있었습니다. 경쟁 병원 대비 어디가 부족한지 명확해졌어요.",
    author: "김OO 원장",
    org: "강남 피부과",
  },
  {
    quote: "매주 순위가 올라가는 걸 보면서 마케팅 방향이 맞다는 확신이 들었습니다. 데이터가 곧 확신이에요.",
    author: "이OO 원장",
    org: "해운대 치과",
  },
  {
    quote: "지역 경쟁 분석 리포트 덕분에 어떤 키워드에 집중해야 하는지 바로 알 수 있었습니다.",
    author: "박OO 원장",
    org: "분당 정형외과",
  },
];

const colorMap: Record<string, string> = {
  blue: "bg-blue-50 text-blue-600",
  emerald: "bg-emerald-50 text-emerald-600",
  orange: "bg-orange-50 text-orange-600",
  purple: "bg-purple-50 text-purple-600",
  pink: "bg-pink-50 text-pink-600",
  amber: "bg-amber-50 text-amber-600",
};

export default function LandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white text-slate-800">
      {/* ====== Navigation ====== */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="플레이스 진" width={240} height={60} className="h-10 sm:h-14 w-auto object-contain" />
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/top-exposure"
              className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:from-blue-500 hover:to-indigo-500 transition-all shadow-md shadow-blue-600/20"
            >
              플레이스 상위노출
            </Link>
            <button
              onClick={() => router.push("/")}
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              대시보드 바로가기
            </button>
          </div>
        </div>
      </nav>

      {/* ====== Hero ====== */}
      <section className="pt-20 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium mb-6">
                <Building2 className="w-3.5 h-3.5" />
                병·의원 전용 스마트 랭킹 솔루션
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight text-slate-900 mb-6">
                네이버 플레이스 순위를
                <br />
                <span className="text-blue-600">데이터로 관리하세요</span>
              </h1>
              <p className="text-lg text-slate-500 mb-8 leading-relaxed max-w-lg">
                블로그 리뷰 수, 증가 속도, 트래픽 유입까지. 경쟁 병원 대비 내 순위를 한눈에 파악하고, 마케팅 전략을 데이터로 세우세요.
              </p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => router.push("/")}
                  className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
                >
                  지금 바로 시작하기
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
                  className="px-6 py-3 text-slate-600 font-medium rounded-xl hover:bg-slate-50 transition-colors"
                >
                  기능 알아보기
                </button>
              </div>
            </div>

            {/* Dashboard mockup */}
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  { label: "종합 점수", value: "42.35", delta: "+12.3", positive: true },
                  { label: "블로그 리뷰", value: "1,200", delta: "+45건", positive: true },
                  { label: "리뷰 가속도", value: "45", delta: "30일", positive: false },
                  { label: "지역 순위", value: "1위", delta: "/9개 병원", positive: false },
                ].map((s) => (
                  <div key={s.label} className="bg-white rounded-xl border border-slate-100 p-3">
                    <p className="text-xs text-slate-400 mb-1">{s.label}</p>
                    <p className="text-xl font-bold text-slate-800">{s.value}</p>
                    <p className={`text-xs font-medium ${s.positive ? "text-green-500" : "text-slate-400"}`}>
                      {s.delta}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-center text-xs text-slate-300">
                실제 대시보드 화면 예시 (강남 피부과 데이터)
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ====== Features ====== */}
      <section id="features" className="py-20 px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-3">마케팅 성과를 숫자로 확인하세요</h2>
            <p className="text-slate-500">감이 아닌 데이터 기반으로 병원 마케팅의 방향을 잡아드립니다</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl border border-slate-100 p-6 hover:shadow-md transition-shadow">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${colorMap[f.color]}`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-800 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== All Features Free ====== */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-50 text-green-600 text-xs font-semibold mb-4">
              <Crown className="w-3.5 h-3.5" />
              모든 기능 무료 제공
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 mb-3">가입 없이 모든 기능을 사용하세요</h2>
            <p className="text-slate-500">별도 결제나 회원가입 없이, 바로 대시보드에서 분석을 시작할 수 있습니다.</p>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
            <div className="grid sm:grid-cols-2 gap-3 mb-8">
              {HIGHLIGHTS.map((h) => (
                <div key={h} className="flex items-center gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-green-500 shrink-0" />
                  {h}
                </div>
              ))}
            </div>
            <button
              onClick={() => router.push("/")}
              className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
            >
              대시보드 바로가기
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ====== Testimonials ====== */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-10 text-center">원장님들의 이야기</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.author} className="bg-white rounded-2xl border border-slate-100 p-6">
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="font-semibold text-slate-800 text-sm">{t.author}</p>
                <p className="text-xs text-slate-400">{t.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== Bottom CTA ====== */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-4">지금 바로 시작하세요</h2>
          <p className="text-slate-500 mb-8">가입 없이 바로 사용할 수 있습니다. 키워드를 검색하고 경쟁 분석을 시작하세요.</p>
          <button
            onClick={() => router.push("/")}
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
          >
            대시보드 바로가기
          </button>
        </div>
      </section>

      {/* ====== Footer ====== */}
      <footer className="border-t border-slate-100 py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              <Image src="/logo.png" alt="플레이스 진" width={160} height={40} className="h-10 w-auto object-contain" />
            </div>
            <div className="flex items-center gap-6 text-xs text-slate-300">
              <a href="#" className="hover:text-slate-500 transition-colors">이용약관</a>
              <a href="#" className="hover:text-slate-500 transition-colors">개인정보처리방침</a>
            </div>
          </div>

          {/* 사업자 정보 */}
          <div className="pt-6 border-t border-slate-100 space-y-1.5 text-center sm:text-left">
            <p className="text-xs text-slate-400">
              <span className="font-medium text-slate-500">상호명</span>&nbsp;(주)유심 &nbsp;|&nbsp;
              <span className="font-medium text-slate-500">대표자</span> 고미정
            </p>
            <p className="text-xs text-slate-400">
              <span className="font-medium text-slate-500">사업장 소재지</span> 경기도 의정부시 호암로 220-14, 상현빌딩 201호
            </p>
            <p className="text-xs text-slate-400">
              <span className="font-medium text-slate-500">대표 전화</span>&nbsp;010-4332-1260 &nbsp;|&nbsp;
              <span className="font-medium text-slate-500">이메일</span> placejin@gmail.com
            </p>
            <p className="text-xs text-slate-300 pt-2">
              &copy; {new Date().getFullYear()} 플레이스 진 (Place Jin). All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
