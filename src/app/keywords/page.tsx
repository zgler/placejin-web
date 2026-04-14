"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getToken, getUser, authFetch } from "../lib/auth";
import { ArrowLeft, Plus, Trash2, Search, Tag, Loader2, AlertCircle } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

type Keyword = {
  id: string;
  keyword: string;
  isActive: boolean;
  createdAt: string;
};

export default function KeywordsPage() {
  const router = useRouter();
  const [keywords, setKeywords] = useState<Keyword[]>([]);
  const [loading, setLoading] = useState(true);
  const [newKeyword, setNewKeyword] = useState("");
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const user = getUser();

  useEffect(() => {
    if (!getToken()) { router.replace("/login"); return; }
    fetchKeywords();
  }, [router]);

  async function fetchKeywords() {
    setLoading(true);
    try {
      const res = await authFetch(`${API_BASE}/api/keywords`);
      if (res.ok) setKeywords(await res.json());
    } catch {}
    setLoading(false);
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!newKeyword.trim()) return;

    setAdding(true);
    setError(null);
    try {
      const res = await authFetch(`${API_BASE}/api/keywords`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword: newKeyword.trim() }),
      });
      if (res.ok) {
        setNewKeyword("");
        fetchKeywords();
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.message ?? "키워드 추가 실패");
      }
    } catch {
      setError("서버 연결 오류");
    }
    setAdding(false);
  }

  async function handleDelete(id: string) {
    try {
      await authFetch(`${API_BASE}/api/keywords/${id}`, { method: "DELETE" });
      setKeywords((prev) => prev.filter((k) => k.id !== id));
    } catch {}
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
      </div>
    );
  }

  const activeKeywords = keywords.filter((k) => k.isActive);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => router.push("/")} className="text-slate-400 hover:text-slate-600">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-lg font-bold text-slate-800">키워드 관리</h1>
              <p className="text-xs text-slate-400">네이버 플레이스 랭킹을 추적할 검색 키워드를 설정하세요</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* 키워드 추가 폼 */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
          <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-2">
            <Search className="w-4 h-4 text-blue-500" />
            키워드 추가
          </h3>
          <form onSubmit={handleAdd} className="flex gap-3">
            <input
              type="text"
              value={newKeyword}
              onChange={(e) => setNewKeyword(e.target.value)}
              placeholder="예: 사상구 한의원, 부산 교정치과"
              className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={adding || !newKeyword.trim()}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              <Plus className="w-4 h-4" />
              {adding ? "추가 중..." : "추가"}
            </button>
          </form>

          {error && (
            <div className="mt-3 flex items-center gap-2 text-sm text-amber-600 bg-amber-50 px-4 py-2.5 rounded-lg">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}

          <p className="mt-3 text-xs text-slate-400">
            네이버 지도에서 검색할 키워드를 입력하세요. 매일 자동으로 순위가 수집됩니다.
          </p>
        </div>

        {/* 키워드 목록 */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Tag className="w-4 h-4 text-indigo-500" />
              등록된 키워드
            </h3>
            <span className="text-xs text-slate-400">{activeKeywords.length}개 활성</span>
          </div>

          {activeKeywords.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <Search className="w-10 h-10 text-slate-200 mx-auto mb-3" />
              <p className="text-sm text-slate-400">등록된 키워드가 없습니다</p>
              <p className="text-xs text-slate-300 mt-1">위 입력란에서 추적할 키워드를 추가하세요</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {activeKeywords.map((kw) => (
                <div key={kw.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center">
                      <Search className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-800">{kw.keyword}</p>
                      <p className="text-xs text-slate-400">
                        등록일: {new Date(kw.createdAt).toLocaleDateString("ko-KR")}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleDelete(kw.id)}
                    className="p-2 text-slate-300 hover:text-red-500 rounded-lg hover:bg-red-50 transition-all"
                    title="삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
