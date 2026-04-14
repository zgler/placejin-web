"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { login, register, setAuth } from "../lib/auth";
import { Search, MapPin, Building2, ChevronRight } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

type PlaceResult = {
  id: string;
  name: string;
  address: string | null;
  category: string | null;
  _count: { rankingSnapshots: number };
};

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [step, setStep] = useState<"form" | "selectPlace">("form");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // 병원 검색
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<PlaceResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<PlaceResult | null>(null);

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
          setSearchError("검색에 실패했습니다.");
          setSearchResults([]);
        }
      } catch (err) {
        console.error("병원 검색 오류:", err);
        setSearchError("서버에 연결할 수 없습니다.");
        setSearchResults([]);
      }
      setSearching(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === "login") {
        await login(email, password);
        router.push("/");
      } else {
        // 회원가입: 폼 제출 후 병원 선택 단계로
        const res = await fetch(`${API_BASE}/api/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email,
            password,
            name,
            placeId: selectedPlace?.id ?? undefined,
          }),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.message ?? "회원가입 실패");
        }
        const data = await res.json();
        setAuth(data.token, data.user);

        // 회원가입 완료 → 온보딩 가이드로 이동
        router.push("/onboarding");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLinkPlace(placeId: string) {
    try {
      const token = localStorage.getItem("placejin_token");
      const res = await fetch(`${API_BASE}/api/places/link`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ placeId }),
      });
      if (res.ok) {
        // 토큰에 placeId 업데이트
        const userStr = localStorage.getItem("placejin_user");
        if (userStr) {
          const user = JSON.parse(userStr);
          user.placeId = placeId;
          localStorage.setItem("placejin_user", JSON.stringify(user));
        }
        router.push("/");
      } else {
        setError("병원 연결에 실패했습니다.");
      }
    } catch (err) {
      console.error("병원 연결 오류:", err);
      setError("서버에 연결할 수 없습니다.");
    }
  }

  function handleSkipPlace() {
    router.push("/");
  }

  // 병원 선택 화면
  if (step === "selectPlace") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center px-4">
        <div className="w-full max-w-lg">
          <div className="text-center mb-8">
            <div className="inline-flex w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 items-center justify-center text-white font-bold text-2xl shadow-lg mb-4">
              진
            </div>
            <h1 className="text-2xl font-bold text-slate-800">내 병원 찾기</h1>
            <p className="text-slate-400 text-sm mt-1">네이버 플레이스에 등록된 병원을 검색하세요</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6">
            {/* 검색 */}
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

            {/* 검색 결과 */}
            <div className="max-h-80 overflow-y-auto space-y-2">
              {searching && (
                <div className="text-center py-8 text-slate-400 text-sm">검색 중...</div>
              )}

              {!searching && searchError && (
                <div className="text-center py-8">
                  <p className="text-red-400 text-sm">{searchError}</p>
                </div>
              )}
              {!searching && !searchError && searchResults.length === 0 && searchQuery.length >= 2 && (
                <div className="text-center py-8">
                  <Building2 className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-slate-400 text-sm">검색 결과가 없습니다</p>
                  <p className="text-slate-300 text-xs mt-1">관리자에게 병원 등록을 요청하세요</p>
                </div>
              )}

              {searchResults.map((place) => (
                <button
                  key={place.id}
                  onClick={() => handleLinkPlace(place.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all text-left group"
                >
                  <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">{place.name}</p>
                    <p className="text-xs text-slate-400 truncate">{place.address ?? "주소 미등록"}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors shrink-0" />
                </button>
              ))}
            </div>

            {/* 건너뛰기 */}
            <button
              onClick={handleSkipPlace}
              className="w-full mt-4 py-2.5 text-sm text-slate-400 hover:text-slate-600 transition-colors"
            >
              나중에 설정할게요
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* 로고 */}
        <div className="text-center mb-8">
          <Image src="/logo.png" alt="플레이스 진" width={320} height={100} className="h-20 sm:h-28 w-auto object-contain mx-auto mb-2" priority />
          <p className="text-slate-400 text-sm mt-1">스마트 메디컬 랭킹 대시보드</p>
        </div>

        {/* 폼 카드 */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8">
          {/* 탭 */}
          <div className="flex bg-slate-100 rounded-lg p-1 mb-6">
            <button
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                mode === "login" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"
              }`}
              onClick={() => { setMode("login"); setError(null); }}
            >
              로그인
            </button>
            <button
              className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
                mode === "register" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"
              }`}
              onClick={() => { setMode("register"); setError(null); }}
            >
              회원가입
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">이름 (원장님 성함)</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="홍길동"
                  required
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">이메일</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="doctor@example.com"
                required
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">비밀번호</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="6자 이상"
                required
                minLength={6}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 text-sm px-4 py-2.5 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors text-sm"
            >
              {loading ? "처리 중..." : mode === "login" ? "로그인" : "회원가입"}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Place Jin &copy; 2025. 한의원/병의원 전용 솔루션.
        </p>
      </div>
    </div>
  );
}
