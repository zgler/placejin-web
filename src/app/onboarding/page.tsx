"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getToken, getUser, authFetch } from "../lib/auth";
import {
  Building2, Search, Tag, BarChart3, ArrowRight,
  Check, MapPin, ChevronRight, Loader2,
} from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

type PlaceResult = {
  id: string;
  name: string;
  address: string | null;
  category: string | null;
};

const STEPS = [
  {
    id: "hospital",
    title: "내 병원 연결",
    desc: "네이버 플레이스에 등록된 병원을 검색하여 연결하세요",
    icon: Building2,
    color: "blue",
  },
  {
    id: "keywords",
    title: "키워드 등록",
    desc: "순위를 추적할 검색 키워드를 등록하세요",
    icon: Tag,
    color: "indigo",
  },
  {
    id: "dashboard",
    title: "대시보드 확인",
    desc: "랭킹 데이터가 수집되면 대시보드에서 확인할 수 있습니다",
    icon: BarChart3,
    color: "emerald",
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<PlaceResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [linkedPlace, setLinkedPlace] = useState<PlaceResult | null>(null);
  const [newKeyword, setNewKeyword] = useState("");
  const [keywords, setKeywords] = useState<string[]>([]);
  const [addingKeyword, setAddingKeyword] = useState(false);

  useEffect(() => {
    if (!getToken()) { router.replace("/login"); return; }

    // 이미 병원이 연결되어 있으면 키워드 단계로 건너뛰기
    const user = getUser();
    if (user?.placeId) setCurrentStep(1);
  }, [router]);

  // 병원 검색 디바운스
  useEffect(() => {
    if (searchQuery.length < 2) { setSearchResults([]); setSearchError(null); return; }

    const timer = setTimeout(async () => {
      setSearching(true);
      setSearchError(null);
      try {
        const res = await fetch(`${API_BASE}/api/places/search?q=${encodeURIComponent(searchQuery)}`);
        if (res.ok) {
          setSearchResults(await res.json());
        } else {
          setSearchError("검색에 실패했습니다. 다시 시도해주세요.");
          setSearchResults([]);
        }
      } catch (err) {
        console.error("병원 검색 오류:", err);
        setSearchError("서버에 연결할 수 없습니다. 잠시 후 다시 시도해주세요.");
        setSearchResults([]);
      }
      setSearching(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  async function handleLinkPlace(place: PlaceResult) {
    try {
      const res = await authFetch(`${API_BASE}/api/places/link`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ placeId: place.id }),
      });
      if (res.ok) {
        // localStorage 업데이트
        const userStr = localStorage.getItem("placejin_user");
        if (userStr) {
          const user = JSON.parse(userStr);
          user.placeId = place.id;
          localStorage.setItem("placejin_user", JSON.stringify(user));
        }
        setLinkedPlace(place);
        setCurrentStep(1);
      } else {
        setSearchError("병원 연결에 실패했습니다. 다시 시도해주세요.");
      }
    } catch (err) {
      console.error("병원 연결 오류:", err);
      setSearchError("서버에 연결할 수 없습니다.");
    }
  }

  const [keywordError, setKeywordError] = useState<string | null>(null);

  async function handleAddKeyword() {
    if (!newKeyword.trim() || addingKeyword) return;
    setAddingKeyword(true);
    setKeywordError(null);
    try {
      const res = await authFetch(`${API_BASE}/api/keywords`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword: newKeyword.trim() }),
      });
      if (res.ok) {
        setKeywords((prev) => [...prev, newKeyword.trim()]);
        setNewKeyword("");
      } else {
        const err = await res.json().catch(() => ({}));
        setKeywordError(err.error?.message ?? "키워드 등록에 실패했습니다.");
      }
    } catch (err) {
      console.error("키워드 등록 오류:", err);
      setKeywordError("서버에 연결할 수 없습니다.");
    }
    setAddingKeyword(false);
  }

  function handleComplete() {
    // 온보딩 완료 표시
    localStorage.setItem("placejin_onboarding_done", "true");
    router.push("/");
  }

  const colorMap: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600",
    indigo: "bg-indigo-50 text-indigo-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg">
        {/* 로고 + 진행 상태 */}
        <div className="text-center mb-8">
          <div className="inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 items-center justify-center text-white font-bold text-2xl shadow-lg mb-4">
            진
          </div>
          <h1 className="text-2xl font-bold text-slate-800">시작 가이드</h1>
          <p className="text-slate-400 text-sm mt-1">3단계만 완료하면 대시보드를 사용할 수 있습니다</p>
        </div>

        {/* 진행 바 */}
        <div className="flex items-center gap-2 mb-8 max-w-xs mx-auto">
          {STEPS.map((step, i) => (
            <React.Fragment key={step.id}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  i < currentStep
                    ? "bg-emerald-500 text-white"
                    : i === currentStep
                    ? "bg-blue-600 text-white"
                    : "bg-slate-200 text-slate-400"
                }`}
              >
                {i < currentStep ? <Check className="w-4 h-4" /> : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-1 rounded-full transition-all ${
                    i < currentStep ? "bg-emerald-500" : "bg-slate-200"
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* 스텝 카드 */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 sm:p-8">
          {/* Step 헤더 */}
          <div className="flex items-center gap-3 mb-6">
            <div className={`w-10 h-10 rounded-xl ${colorMap[STEPS[currentStep].color]} flex items-center justify-center`}>
              {React.createElement(STEPS[currentStep].icon, { className: "w-5 h-5" })}
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-800">{STEPS[currentStep].title}</h2>
              <p className="text-xs text-slate-400">{STEPS[currentStep].desc}</p>
            </div>
          </div>

          {/* Step 0: 병원 연결 */}
          {currentStep === 0 && (
            <div>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="병원명 또는 지역으로 검색..."
                  autoFocus
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="max-h-64 overflow-y-auto space-y-2">
                {searching && (
                  <div className="text-center py-6 text-slate-400 text-sm flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> 검색 중...
                  </div>
                )}
                {!searching && searchError && (
                  <div className="text-center py-6">
                    <p className="text-red-400 text-sm">{searchError}</p>
                  </div>
                )}
                {!searching && !searchError && searchResults.length === 0 && searchQuery.length >= 2 && (
                  <div className="text-center py-6">
                    <Building2 className="w-8 h-8 text-slate-200 mx-auto mb-2" />
                    <p className="text-slate-400 text-sm">검색 결과가 없습니다</p>
                    <p className="text-slate-300 text-xs mt-1">관리자에게 병원 등록을 요청하세요</p>
                  </div>
                )}
                {searchResults.map((place) => (
                  <button
                    key={place.id}
                    onClick={() => handleLinkPlace(place)}
                    className="w-full flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all text-left group"
                  >
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800 truncate">{place.name}</p>
                      <p className="text-xs text-slate-400 truncate">{place.address ?? "주소 미등록"}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 shrink-0" />
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentStep(1)}
                className="w-full mt-4 py-2 text-sm text-slate-400 hover:text-slate-600 transition-colors"
              >
                나중에 연결할게요
              </button>
            </div>
          )}

          {/* Step 1: 키워드 등록 */}
          {currentStep === 1 && (
            <div>
              {linkedPlace && (
                <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 border border-emerald-100 rounded-lg mb-4 text-sm">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-700 font-medium">{linkedPlace.name}</span>
                  <span className="text-emerald-500">연결됨</span>
                </div>
              )}

              <form
                onSubmit={(e) => { e.preventDefault(); handleAddKeyword(); }}
                className="flex gap-2 mb-4"
              >
                <input
                  type="text"
                  value={newKeyword}
                  onChange={(e) => setNewKeyword(e.target.value)}
                  placeholder="예: 사상구 한의원, 부산 교정치과"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  disabled={addingKeyword || !newKeyword.trim()}
                  className="px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors"
                >
                  {addingKeyword ? "..." : "추가"}
                </button>
              </form>

              {keywordError && (
                <p className="text-sm text-red-400 mb-2">{keywordError}</p>
              )}

              {keywords.length > 0 && (
                <div className="space-y-2 mb-4">
                  {keywords.map((kw, i) => (
                    <div key={i} className="flex items-center gap-2 px-3 py-2 bg-blue-50 rounded-lg">
                      <Tag className="w-3.5 h-3.5 text-blue-500" />
                      <span className="text-sm text-blue-700">{kw}</span>
                    </div>
                  ))}
                </div>
              )}

              <p className="text-xs text-slate-400 mb-6">
                네이버 지도에서 검색할 키워드를 등록하면 매일 자동으로 순위가 수집됩니다.
                {keywords.length === 0 && " 최소 1개 이상 등록을 권장합니다."}
              </p>

              <button
                onClick={() => setCurrentStep(2)}
                className="w-full py-2.5 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                다음 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Step 2: 완료 */}
          {currentStep === 2 && (
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-emerald-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">설정 완료!</h3>
              <p className="text-sm text-slate-500 mb-6">
                이제 대시보드에서 랭킹 데이터를 확인할 수 있습니다.
                <br />
                데이터 수집은 매일 자동으로 진행됩니다.
              </p>

              <div className="bg-slate-50 rounded-xl p-4 mb-6 text-left space-y-3">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-sm text-slate-600">
                    {linkedPlace ? `${linkedPlace.name} 연결됨` : "병원 연결 (나중에 설정)"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-sm text-slate-600">
                    키워드 {keywords.length}개 등록{keywords.length === 0 ? " (나중에 설정)" : "됨"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-sm text-slate-600">14일 무료 체험 시작됨</span>
                </div>
              </div>

              <button
                onClick={handleComplete}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                대시보드로 이동 <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
