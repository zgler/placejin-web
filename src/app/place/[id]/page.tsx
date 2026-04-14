"use client";

import React, { useEffect, useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import {
  Loader2,
  ArrowLeft,
  Phone,
  MapPin,
  Clock,
  ExternalLink,
  MessageSquare,
  FileText,
  Trophy,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  BarChart3,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  AreaChart,
  Area,
} from "recharts";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

/* ── 타입 ── */
type RankingItem = {
  rank: number;
  externalId: string;
  name: string;
  address: string;
  category: string;
  visitorReviewCount: number;
  blogReviewCount: number;
  exposureGrade: number;
  estimatedTraffic: number | null;
  prevVisitorReviewCount: number | null;
  prevBlogReviewCount: number | null;
  prevRank: number | null;
  prevDate: string | null;
};

type SearchContext = {
  keyword: string;
  totalResults: number;
  scrapedAt: string;
  rankings: RankingItem[];
};

type PlaceDetail = {
  externalId: string;
  name: string;
  address: string;
  roadAddress: string;
  category: string;
  keywords: string[];
  blogReviewCount: number;
  visitorReviewCount: number;
  imageUrl: string | null;
  phone: string | null;
  businessHours: string | null;
  scrapedAt: string;
};

type HistoryPoint = {
  recordedAt: string;
  visitorReviewsTotal: number;
  blogReviewsTotal: number;
  totalScore: number;
  mainKeywordRank: number | null;
};

type PlaceHistory = {
  place: {
    id: string;
    name: string;
    externalId: string;
    address: string;
    category: string;
  };
  snapshots: HistoryPoint[];
};

/* ── 유틸 ── */
function fmtDate(iso: string) {
  const d = new Date(iso);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

function gradeStars(grade: number) {
  return "★".repeat(grade) + "☆".repeat(5 - grade);
}

function gradeColor(grade: number) {
  if (grade >= 4) return "text-blue-600";
  if (grade >= 3) return "text-indigo-500";
  if (grade >= 2) return "text-amber-500";
  return "text-slate-400";
}

/* ── 메인 ── */
export default function PlaceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const rawId = params.id as string;
  const placeId = rawId.startsWith("naver_") ? rawId.slice(6) : rawId;

  const [detail, setDetail] = useState<PlaceDetail | null>(null);
  const [history, setHistory] = useState<PlaceHistory | null>(null);
  const [searchCtx, setSearchCtx] = useState<SearchContext | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // sessionStorage에서 검색 컨텍스트 로드
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("placejin_search_context");
      if (raw) setSearchCtx(JSON.parse(raw));
    } catch {}
  }, []);

  // 상세 정보 + 히스토리 로드
  useEffect(() => {
    if (!placeId) return;

    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const [detailRes, historyRes] = await Promise.allSettled([
          fetch(`${API_BASE}/api/place-detail/${placeId}`),
          fetch(`${API_BASE}/api/ranking/${placeId}/history?days=30`),
        ]);
        if (detailRes.status === "fulfilled" && detailRes.value.ok) {
          setDetail(await detailRes.value.json());
        }
        if (historyRes.status === "fulfilled" && historyRes.value.ok) {
          setHistory(await historyRes.value.json());
        }
      } catch (err: any) {
        setError(err.message || "데이터 로드 실패");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [placeId]);

  // 새로고침
  const handleRefresh = async () => {
    if (!placeId || refreshing) return;
    setRefreshing(true);
    try {
      const [detailRes, historyRes] = await Promise.allSettled([
        fetch(`${API_BASE}/api/place-detail/${placeId}?refresh=true`),
        fetch(`${API_BASE}/api/ranking/${placeId}/history?days=30`),
      ]);
      if (detailRes.status === "fulfilled" && detailRes.value.ok) {
        setDetail(await detailRes.value.json());
      }
      if (historyRes.status === "fulfilled" && historyRes.value.ok) {
        setHistory(await historyRes.value.json());
      }
    } catch {} finally {
      setRefreshing(false);
    }
  };

  // 이 업체의 검색 컨텍스트 내 데이터
  const myRanking = useMemo(() => {
    if (!searchCtx) return null;
    return searchCtx.rankings.find(
      (r) => r.externalId === rawId || r.externalId === `naver_${placeId}` || r.externalId === placeId
    ) ?? null;
  }, [searchCtx, rawId, placeId]);

  // 경쟁 비교용 상위 업체 (내 업체 포함)
  const competitorData = useMemo(() => {
    if (!searchCtx || !myRanking) return null;

    const rankings = searchCtx.rankings;
    // 상위 5개 + 내 업체 (중복 제거)
    const top5 = rankings.slice(0, 5);
    const myInTop5 = top5.some((r) => r.externalId === myRanking.externalId);
    const list = myInTop5 ? top5 : [...top5, myRanking].sort((a, b) => a.rank - b.rank);

    return list.map((r) => ({
      name: r.name.length > 8 ? r.name.slice(0, 8) + "…" : r.name,
      fullName: r.name,
      rank: r.rank,
      visitorReviews: r.visitorReviewCount,
      blogReviews: r.blogReviewCount,
      isMe: r.externalId === myRanking.externalId,
    }));
  }, [searchCtx, myRanking]);

  // 전체 평균 계산
  const avgStats = useMemo(() => {
    if (!searchCtx) return null;
    const rankings = searchCtx.rankings;
    const len = rankings.length;
    if (len === 0) return null;
    return {
      avgVisitor: Math.round(rankings.reduce((s, r) => s + r.visitorReviewCount, 0) / len),
      avgBlog: Math.round(rankings.reduce((s, r) => s + r.blogReviewCount, 0) / len),
    };
  }, [searchCtx]);

  // 인사이트 생성
  const insights = useMemo(() => {
    const list: Array<{ type: "positive" | "warning" | "neutral"; text: string }> = [];
    if (!myRanking || !searchCtx) return list;

    const rankings = searchCtx.rankings;
    const totalCount = rankings.length;

    // 순위 인사이트
    if (myRanking.rank <= 3) {
      list.push({ type: "positive", text: `"${searchCtx.keyword}" 검색 결과 상위 3위 안에 노출되고 있습니다.` });
    } else if (myRanking.rank <= 5) {
      list.push({ type: "neutral", text: `현재 ${myRanking.rank}위입니다. 상위 3위 진입까지 조금 더 필요합니다.` });
    } else {
      list.push({ type: "warning", text: `현재 ${myRanking.rank}위로, 상위 노출 영역(1~5위) 밖에 있습니다.` });
    }

    // 방문자 리뷰 비교
    if (avgStats) {
      const vrDiff = myRanking.visitorReviewCount - avgStats.avgVisitor;
      if (vrDiff > 0) {
        list.push({ type: "positive", text: `방문자 리뷰가 전체 평균(${avgStats.avgVisitor.toLocaleString()})보다 ${vrDiff.toLocaleString()}개 많습니다.` });
      } else if (vrDiff < 0) {
        list.push({ type: "warning", text: `방문자 리뷰가 전체 평균(${avgStats.avgVisitor.toLocaleString()})보다 ${Math.abs(vrDiff).toLocaleString()}개 부족합니다.` });
      }

      // 블로그 리뷰 비교
      const brDiff = myRanking.blogReviewCount - avgStats.avgBlog;
      if (brDiff < 0) {
        list.push({ type: "warning", text: `블로그 리뷰가 전체 평균(${avgStats.avgBlog.toLocaleString()})보다 ${Math.abs(brDiff).toLocaleString()}개 부족합니다. 블로그 마케팅 강화를 고려해보세요.` });
      } else if (brDiff > 0) {
        list.push({ type: "positive", text: `블로그 리뷰가 전체 평균 대비 ${brDiff.toLocaleString()}개 많습니다.` });
      }
    }

    // 순위 변화
    if (myRanking.prevRank !== null) {
      const rankDiff = myRanking.prevRank - myRanking.rank;
      if (rankDiff > 0) {
        list.push({ type: "positive", text: `이전 대비 순위가 ${rankDiff}단계 상승했습니다.` });
      } else if (rankDiff < 0) {
        list.push({ type: "warning", text: `이전 대비 순위가 ${Math.abs(rankDiff)}단계 하락했습니다.` });
      }
    }

    // 상위 업체와 리뷰 격차
    if (myRanking.rank > 1) {
      const top1 = rankings[0];
      if (top1) {
        const blogGap = top1.blogReviewCount - myRanking.blogReviewCount;
        if (blogGap > 0) {
          list.push({ type: "neutral", text: `1위 업체(${top1.name})와 블로그 리뷰 격차: ${blogGap.toLocaleString()}개` });
        }
      }
    }

    return list;
  }, [myRanking, searchCtx, avgStats]);

  // 히스토리 차트 데이터
  const chartData = useMemo(() => {
    return (history?.snapshots || []).map((s) => ({
      date: fmtDate(s.recordedAt),
      visitorReviews: s.visitorReviewsTotal,
      blogReviews: s.blogReviewsTotal,
      rank: s.mainKeywordRank,
    }));
  }, [history]);

  // 기본 정보
  const placeName = detail?.name || myRanking?.name || history?.place?.name || "업체 정보";
  const address = detail?.roadAddress || detail?.address || myRanking?.address || history?.place?.address || "";
  const category = detail?.category || myRanking?.category || history?.place?.category || "";
  const visitorReviews = detail?.visitorReviewCount ?? myRanking?.visitorReviewCount ?? 0;
  const blogReviews = detail?.blogReviewCount ?? myRanking?.blogReviewCount ?? 0;

  /* ── 로딩 ── */
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center">
        <div className="relative mb-6">
          <div className="absolute inset-0 bg-blue-500 rounded-full animate-ping opacity-20" />
          <div className="relative bg-gradient-to-tr from-blue-600 to-indigo-500 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg">
            <Loader2 className="w-8 h-8 text-white animate-spin" />
          </div>
        </div>
        <h2 className="text-lg font-bold text-slate-800 mb-2">업체 상세 정보 분석 중...</h2>
        <p className="text-slate-500 text-sm">데이터를 가져오고 있습니다</p>
      </div>
    );
  }

  if (error && !detail && !history && !myRanking) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center max-w-md">
          <p className="text-red-600 font-medium mb-3">{error}</p>
          <button onClick={() => router.back()} className="text-sm text-blue-600 hover:underline">
            돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── 헤더 ── */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-[1200px] mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => {
              // 검색 컨텍스트가 있으면 대시보드로, 없으면 브라우저 뒤로가기
              if (searchCtx) {
                router.push("/");
              } else if (window.history.length > 1) {
                router.back();
              } else {
                router.push("/");
              }
            }}
            className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            검색결과로
          </button>
          <div className="h-5 w-px bg-slate-200" />
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="플레이스 진" width={240} height={60} className="h-10 sm:h-14 w-auto object-contain" />
            <span className="text-sm font-bold text-slate-700">{placeName}</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <a
              href={`https://m.place.naver.com/place/${placeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              네이버에서 보기
            </a>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-500 hover:text-blue-600 bg-slate-50 hover:bg-blue-50 rounded-lg border border-slate-200 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`} />
              {refreshing ? "갱신 중..." : "새로고침"}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-4 py-6 space-y-5">

        {/* ── 1. 기본 정보 + 경쟁력 요약 카드 ── */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* 왼쪽: 업체 정보 */}
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-extrabold text-slate-900 mb-2">{placeName}</h1>
              {category && (
                <span className="inline-flex px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs font-medium mb-3">
                  {category.split(">").pop()?.trim() || category}
                </span>
              )}
              <div className="space-y-2 mt-3">
                {address && (
                  <div className="flex items-start gap-2 text-sm text-slate-600">
                    <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                    <span>{address}</span>
                  </div>
                )}
                {detail?.phone && (
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{detail.phone}</span>
                  </div>
                )}
                {detail?.businessHours && (
                  <div className="flex items-start gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                    <span>{detail.businessHours}</span>
                  </div>
                )}
              </div>
              {searchCtx && (
                <p className="mt-4 text-xs text-slate-400">
                  검색 키워드: <span className="font-semibold text-slate-500">&quot;{searchCtx.keyword}&quot;</span>
                  {" "}({new Date(searchCtx.scrapedAt).toLocaleString("ko-KR")})
                </p>
              )}
            </div>

            {/* 오른쪽: 핵심 지표 카드 */}
            <div className="grid grid-cols-3 gap-3 lg:w-[400px] shrink-0">
              {/* 순위 */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 text-center border border-blue-100">
                <Trophy className="w-5 h-5 text-blue-500 mx-auto mb-1.5" />
                {myRanking ? (
                  <>
                    <p className="text-2xl font-extrabold text-blue-700">{myRanking.rank}<span className="text-sm font-bold">위</span></p>
                    <p className="text-[10px] text-blue-500 mt-0.5">/{searchCtx?.totalResults ?? "?"}개 업체 중</p>
                    {myRanking.prevRank !== null && (
                      <div className="mt-1">
                        {myRanking.prevRank > myRanking.rank ? (
                          <span className="text-[10px] font-semibold text-green-600 flex items-center justify-center gap-0.5">
                            <TrendingUp className="w-3 h-3" /> {myRanking.prevRank - myRanking.rank}단계 상승
                          </span>
                        ) : myRanking.prevRank < myRanking.rank ? (
                          <span className="text-[10px] font-semibold text-red-500 flex items-center justify-center gap-0.5">
                            <TrendingDown className="w-3 h-3" /> {myRanking.rank - myRanking.prevRank}단계 하락
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-400 flex items-center justify-center gap-0.5">
                            <Minus className="w-3 h-3" /> 변동 없음
                          </span>
                        )}
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-sm text-slate-400 mt-1">검색 데이터 없음</p>
                )}
              </div>

              {/* 방문자 리뷰 */}
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-4 text-center border border-emerald-100">
                <MessageSquare className="w-5 h-5 text-emerald-500 mx-auto mb-1.5" />
                <p className="text-2xl font-extrabold text-emerald-700">{visitorReviews.toLocaleString()}</p>
                <p className="text-[10px] text-emerald-500 mt-0.5">방문자 리뷰</p>
                {myRanking?.prevVisitorReviewCount !== null && myRanking?.prevVisitorReviewCount !== undefined && (
                  <DeltaLabel current={visitorReviews} prev={myRanking.prevVisitorReviewCount} />
                )}
              </div>

              {/* 블로그 리뷰 */}
              <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-4 text-center border border-violet-100">
                <FileText className="w-5 h-5 text-violet-500 mx-auto mb-1.5" />
                <p className="text-2xl font-extrabold text-violet-700">{blogReviews.toLocaleString()}</p>
                <p className="text-[10px] text-violet-500 mt-0.5">블로그 리뷰</p>
                {myRanking?.prevBlogReviewCount !== null && myRanking?.prevBlogReviewCount !== undefined && (
                  <DeltaLabel current={blogReviews} prev={myRanking.prevBlogReviewCount} />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── 2. 경쟁업체 비교 차트 ── */}
        {competitorData && competitorData.length > 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* 방문자 리뷰 비교 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-emerald-500" />
                방문자 리뷰 비교
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={competitorData} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 10, fill: "#94a3b8" }} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fontSize: 11, fill: "#475569" }}
                    width={80}
                  />
                  <Tooltip
                    formatter={(value: any, _name: any, props: any) => [
                      `${Number(value).toLocaleString()}개`,
                      props.payload.fullName,
                    ]}
                    contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e2e8f0" }}
                  />
                  <Bar dataKey="visitorReviews" radius={[0, 4, 4, 0]} name="방문자 리뷰">
                    {competitorData.map((entry, i) => (
                      <Cell key={i} fill={entry.isMe ? "#059669" : "#d1d5db"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* 블로그 리뷰 비교 */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
              <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-violet-500" />
                블로그 리뷰 비교
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={competitorData} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 10, fill: "#94a3b8" }} />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fontSize: 11, fill: "#475569" }}
                    width={80}
                  />
                  <Tooltip
                    formatter={(value: any, _name: any, props: any) => [
                      `${Number(value).toLocaleString()}개`,
                      props.payload.fullName,
                    ]}
                    contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e2e8f0" }}
                  />
                  <Bar dataKey="blogReviews" radius={[0, 4, 4, 0]} name="블로그 리뷰">
                    {competitorData.map((entry, i) => (
                      <Cell key={i} fill={entry.isMe ? "#7c3aed" : "#d1d5db"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ── 3. 실행 가이드 (인사이트) ── */}
        {insights.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-blue-500" />
              경쟁력 분석
            </h3>
            <div className="space-y-2.5">
              {insights.map((ins, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2.5 p-3 rounded-lg text-sm ${
                    ins.type === "positive" ? "bg-green-50 text-green-800" :
                    ins.type === "warning" ? "bg-amber-50 text-amber-800" :
                    "bg-slate-50 text-slate-700"
                  }`}
                >
                  {ins.type === "positive" ? (
                    <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                  ) : ins.type === "warning" ? (
                    <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
                  ) : (
                    <Minus className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  )}
                  <span>{ins.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── 4. 리뷰 증감 추이 (히스토리 데이터 있을 때만) ── */}
        {chartData.length > 1 && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-700 mb-4 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-blue-500" />
              리뷰 추이 (최근 30일)
            </h3>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="visitorGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="blogGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#94a3b8" }} />
                <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} />
                <Tooltip
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e2e8f0" }}
                />
                <Area
                  type="monotone"
                  dataKey="visitorReviews"
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="url(#visitorGrad)"
                  name="방문자 리뷰"
                />
                <Area
                  type="monotone"
                  dataKey="blogReviews"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  fill="url(#blogGrad)"
                  name="블로그 리뷰"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* 검색 컨텍스트가 없을 때 안내 */}
        {!searchCtx && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 text-center">
            <p className="text-blue-700 text-sm font-medium mb-1">경쟁력 비교 데이터가 없습니다</p>
            <p className="text-blue-500 text-xs">
              대시보드에서 키워드 검색 후 업체를 클릭하면 경쟁업체 비교, 인사이트 분석을 확인할 수 있습니다.
            </p>
          </div>
        )}

        {/* 스크래핑 시간 */}
        {detail?.scrapedAt && (
          <p className="text-right text-xs text-slate-400">
            데이터 수집: {new Date(detail.scrapedAt).toLocaleString("ko-KR")}
          </p>
        )}
      </main>

      {/* ====== 푸터 (사업자 정보) ====== */}
      <footer className="border-t border-slate-200 bg-slate-50 py-8 px-4">
        <div className="max-w-5xl mx-auto space-y-1.5 text-center sm:text-left">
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

/* ── 변화량 라벨 ── */
function DeltaLabel({ current, prev }: { current: number; prev: number }) {
  const diff = current - prev;
  if (diff === 0) return <p className="text-[10px] text-slate-400 mt-0.5">변동 없음</p>;
  return (
    <p className={`text-[10px] font-semibold mt-0.5 ${diff > 0 ? "text-green-600" : "text-red-500"}`}>
      {diff > 0 ? `+${diff.toLocaleString()}` : diff.toLocaleString()}
    </p>
  );
}
