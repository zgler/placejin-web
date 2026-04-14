"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Loader2, Search, RefreshCw, Database, Wifi } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

type RankingItem = {
  rank: number;
  externalId: string;
  name: string;
  address: string;
  category: string;
  visitorReviewCount: number;
  blogReviewCount: number;
  totalScore: number;
  scoreRank: number;
  exposureGrade: number;
  estimatedTraffic: number | null;
  representativeKeywords: string[];
  prevVisitorReviewCount: number | null;
  prevBlogReviewCount: number | null;
  prevTotalScore: number | null;
  prevRank: number | null;
  prevDate: string | null;
};

/** 변화량 표시 컴포넌트 */
function DeltaBadge({ current, prev, invert }: { current: number; prev: number | null; invert?: boolean }) {
  if (prev === null) return null;
  const diff = current - prev;
  if (diff === 0) return <span className="text-[10px] text-slate-300 ml-1">-</span>;
  // invert: 순위는 낮을수록 좋으므로 감소가 긍정
  const isPositive = invert ? diff < 0 : diff > 0;
  return (
    <span className={`text-[10px] font-semibold ml-1 ${isPositive ? "text-green-600" : "text-red-500"}`}>
      {diff > 0 ? `▲${diff.toLocaleString()}` : `▼${Math.abs(diff).toLocaleString()}`}
    </span>
  );
}


type RealtimeResult = {
  keyword: string;
  totalResults: number;
  source: "scrape" | "db";
  scrapedAt: string;
  rankings: RankingItem[];
};

export default function Dashboard() {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [resultCount, setResultCount] = useState(10);
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<RealtimeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // 상세→뒤로가기 시 검색 결과 복원
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("placejin_search_context");
      if (saved && !result) {
        const ctx = JSON.parse(saved);
        if (ctx.keyword && ctx.rankings) {
          setSearchKeyword(ctx.keyword);
          setResult({
            keyword: ctx.keyword,
            totalResults: ctx.totalResults,
            scrapedAt: ctx.scrapedAt,
            rankings: ctx.rankings,
            source: ctx.source ?? "scrape",
          });
        }
      }
    } catch {}
  }, []);

  const handleSearchSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchKeyword.trim()) return;

    setIsSearching(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(`${API_BASE}/api/ranking/realtime`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword: searchKeyword.trim(), count: resultCount }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err?.error?.message || `API 호출 실패: ${res.status}`);
      }

      const data: RealtimeResult = await res.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "알 수 없는 오류가 발생했습니다.");
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ====== 헤더 ====== */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="플레이스 진" width={280} height={70} className="h-12 sm:h-16 w-auto object-contain" priority />
          </div>
          <Link
            href="/top-exposure"
            className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:from-blue-500 hover:to-indigo-500 transition-all shadow-md shadow-blue-600/20"
          >
            플레이스 상위노출
          </Link>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-4 py-5">
        {/* ====== 검색 영역 ====== */}
        <form onSubmit={handleSearchSubmit} className="mb-5">
          <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 text-sm text-slate-500 shrink-0">
              <span className="font-medium">키워드</span>
            </div>
            <div className="relative flex-1">
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="예: 중랑 한의원, 사상구 한의원"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-black outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-sm text-slate-500">개수</span>
              <select
                value={resultCount}
                onChange={(e) => setResultCount(Number(e.target.value))}
                className="px-2 py-2 border border-slate-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={30}>30</option>
                <option value={50}>50</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={isSearching || !searchKeyword.trim()}
              className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white font-medium text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            </button>
          </div>
        </form>

        {/* ====== 로딩 ====== */}
        {isSearching && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-20" />
              <div className="relative bg-gradient-to-tr from-blue-600 to-indigo-500 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg">
                <Loader2 className="w-8 h-8 text-white animate-spin" />
              </div>
            </div>
            <h2 className="text-lg font-bold text-slate-800 mb-2">
              네이버 플레이스 실시간 데이터 추출 중...
            </h2>
            <p className="text-slate-500 text-sm">
              <span className="font-semibold text-blue-600">&quot;{searchKeyword}&quot;</span> 키워드 분석 중 (최대 1분 소요)
            </p>
          </div>
        )}

        {/* ====== 에러 ====== */}
        {error && !isSearching && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-5 text-center">
            <p className="text-red-600 text-sm font-medium">{error}</p>
          </div>
        )}

        {/* ====== 결과 테이블 ====== */}
        {result && !isSearching && (
          <>
            {/* 상단 요약 */}
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-slate-700">
                  검색량 : <span className="text-blue-600">{result.totalResults}</span>
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-400">
                  {result.source === "scrape" ? (
                    <><Wifi className="w-3 h-3 text-green-500" /> 실시간 스크래핑</>
                  ) : (
                    <><Database className="w-3 h-3 text-amber-500" /> DB 캐시</>
                  )}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400">
                  {new Date(result.scrapedAt).toLocaleString("ko-KR")}
                </span>
                {result.rankings[0]?.prevDate && (
                  <span className="block text-[10px] text-slate-300">
                    이전 데이터: {new Date(result.rankings[0].prevDate).toLocaleDateString("ko-KR")}
                  </span>
                )}
              </div>
            </div>

            {/* 테이블 */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="px-3 py-2.5 text-center text-xs font-semibold text-slate-500 w-14">순위</th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500 min-w-[160px]">상호</th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500 min-w-[180px]">주소</th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500 w-20">카테고리</th>
                      <th className="px-3 py-2.5 text-right text-xs font-semibold text-slate-500 w-24">방문자 리뷰</th>
                      <th className="px-3 py-2.5 text-right text-xs font-semibold text-slate-500 w-24">블로그 리뷰</th>
                      <th className="px-3 py-2.5 text-right text-xs font-semibold text-slate-500 w-24">유입 추정</th>
                      <th className="px-3 py-2.5 text-left text-xs font-semibold text-slate-500 min-w-[200px]">키워드 목록</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {result.rankings.map((item) => (
                      <tr key={item.rank} className="hover:bg-blue-50/30 transition-colors">
                        <td className="px-3 py-2.5 text-center">
                          <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                            item.rank === 1 ? "bg-blue-600 text-white" :
                            item.rank === 2 ? "bg-blue-100 text-blue-700" :
                            item.rank === 3 ? "bg-blue-50 text-blue-600" :
                            "bg-slate-100 text-slate-500"
                          }`}>
                            {item.rank}
                          </span>
                        </td>
                        <td className="px-3 py-2.5">
                          <Link
                            href={`/place/${item.externalId}`}
                            onClick={() => {
                              // 검색 컨텍스트를 sessionStorage에 저장 → 상세 페이지에서 경쟁 분석에 활용
                              if (result) {
                                sessionStorage.setItem("placejin_search_context", JSON.stringify({
                                  keyword: result.keyword,
                                  totalResults: result.totalResults,
                                  scrapedAt: result.scrapedAt,
                                  source: result.source,
                                  rankings: result.rankings,
                                }));
                              }
                            }}
                            className="font-semibold text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                          >
                            {item.name}
                          </Link>
                        </td>
                        <td className="px-3 py-2.5 text-slate-500 text-xs">{item.address}</td>
                        <td className="px-3 py-2.5">
                          {item.category && (
                            <span className="inline-flex px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded text-xs">
                              {item.category}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-2.5 text-right font-medium text-slate-700">
                          {item.visitorReviewCount.toLocaleString()}
                          <DeltaBadge current={item.visitorReviewCount} prev={item.prevVisitorReviewCount} />
                        </td>
                        <td className="px-3 py-2.5 text-right font-medium text-slate-700">
                          {item.blogReviewCount.toLocaleString()}
                          <DeltaBadge current={item.blogReviewCount} prev={item.prevBlogReviewCount} />
                        </td>
                        <td className="px-3 py-2.5 text-right">
                          {item.estimatedTraffic !== null ? (
                            <span className="font-semibold text-emerald-600 text-xs">
                              ~{item.estimatedTraffic.toLocaleString()}명
                            </span>
                          ) : (
                            <span className="text-[10px] text-slate-300">데이터 축적중</span>
                          )}
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="flex flex-wrap gap-1">
                            {item.representativeKeywords.length > 0 ? (
                              item.representativeKeywords.map((kw, i) => (
                                <span key={i} className="inline-flex px-1.5 py-0.5 bg-blue-50 text-blue-600 rounded text-[10px]">
                                  {kw}
                                </span>
                              ))
                            ) : (
                              <span className="text-xs text-slate-300">-</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* ====== 초기 상태 ====== */}
        {!result && !isSearching && !error && (
          <div className="mt-16 text-center">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-7 h-7 text-blue-300" />
            </div>
            <h3 className="text-lg font-medium text-slate-700 mb-2">실시간 순위 분석을 시작하세요</h3>
            <p className="text-slate-400 text-sm">
              타겟 키워드를 입력하면 네이버 플레이스 데이터를 실시간으로 추출하여<br />
              순위, 리뷰 수, 노출 등급을 분석합니다.
            </p>
          </div>
        )}
      </main>

      {/* ====== 푸터 (사업자 정보) ====== */}
      <footer className="border-t border-slate-200 bg-slate-50 py-8 px-4">
        <div className="max-w-[1600px] mx-auto space-y-1.5 text-center sm:text-left">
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
      </footer>
    </div>
  );
}
