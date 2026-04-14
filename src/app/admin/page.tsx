"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getToken, getUser, authFetch, clearAuth } from "../lib/auth";
import {
  ArrowLeft, LogOut, Users, Building2, TrendingUp, Search,
  CreditCard, RefreshCw, UserCheck
} from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

type PlaceRow = {
  id: string;
  name: string;
  address: string | null;
  externalId: string | null;
  _count: { rankingSnapshots: number; users: number };
};

type UserRow = {
  id: string;
  email: string;
  name: string;
  role: string;
  createdAt: string;
  place: { id: string; name: string } | null;
  subscription: { plan: string; status: string; trialEndsAt: string | null } | null;
};

export default function AdminPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"places" | "users">("places");
  const [places, setPlaces] = useState<PlaceRow[]>([]);
  const [users, setUsers] = useState<UserRow[]>([]);
  const [stats, setStats] = useState({ totalPlaces: 0, totalUsers: 0, totalSnapshots: 0, totalSubscriptions: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [collecting, setCollecting] = useState(false);
  const [collectMsg, setCollectMsg] = useState<string | null>(null);

  const user = getUser();

  useEffect(() => {
    if (!getToken()) { router.replace("/login"); return; }
    if (user?.role !== "admin") { router.replace("/"); return; }
    fetchAdminData();
  }, [router]);

  async function fetchAdminData() {
    setLoading(true);
    try {
      const [overviewRes, usersRes] = await Promise.all([
        authFetch(`${API_BASE}/api/admin/overview`),
        authFetch(`${API_BASE}/api/admin/users`),
      ]);
      if (overviewRes.ok) {
        const data = await overviewRes.json();
        setPlaces(data.places ?? []);
        setStats(data.stats ?? { totalPlaces: 0, totalUsers: 0, totalSnapshots: 0, totalSubscriptions: 0 });
      }
      if (usersRes.ok) {
        const data = await usersRes.json();
        setUsers(data);
      }
    } catch {}
    setLoading(false);
  }

  async function handleCollect() {
    setCollecting(true);
    setCollectMsg(null);
    try {
      const res = await authFetch(`${API_BASE}/api/collect/all`, { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        setCollectMsg(`수집 완료: ${data.results?.length ?? 0}개 키워드 처리됨`);
        fetchAdminData();
      } else {
        setCollectMsg("수집 실패: COLLECT_KEYWORDS 환경변수를 설정해주세요");
      }
    } catch {
      setCollectMsg("수집 실패: 서버 연결 오류");
    }
    setCollecting(false);
  }

  const filteredPlaces = places.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    (p.address ?? "").toLowerCase().includes(search.toLowerCase())
  );

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50/30">
      {/* 헤더 */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => router.push("/")} className="text-slate-400 hover:text-slate-600">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
              A
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-800 leading-tight">관리자 대시보드</h1>
              <p className="text-xs text-slate-400">전체 병원 및 유저 관리</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCollect}
              disabled={collecting}
              className="flex items-center gap-1.5 px-3 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${collecting ? "animate-spin" : ""}`} />
              {collecting ? "수집 중..." : "데이터 수집"}
            </button>
            <button
              onClick={() => { clearAuth(); router.replace("/login"); }}
              className="p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-slate-100 transition-all"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* 수집 메시지 */}
        {collectMsg && (
          <div className={`mb-4 px-4 py-3 rounded-lg text-sm font-medium ${
            collectMsg.includes("완료") ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
          }`}>
            {collectMsg}
          </div>
        )}

        {/* 통계 카드 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-400 uppercase">등록 병원</span>
              <Building2 className="w-4 h-4 text-blue-400" />
            </div>
            <p className="text-3xl font-extrabold text-slate-900">{stats.totalPlaces}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-400 uppercase">가입 유저</span>
              <Users className="w-4 h-4 text-purple-400" />
            </div>
            <p className="text-3xl font-extrabold text-slate-900">{stats.totalUsers}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-400 uppercase">활성 구독</span>
              <CreditCard className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-3xl font-extrabold text-slate-900">{stats.totalSubscriptions}</p>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-400 uppercase">수집 스냅샷</span>
              <TrendingUp className="w-4 h-4 text-orange-400" />
            </div>
            <p className="text-3xl font-extrabold text-slate-900">{stats.totalSnapshots}</p>
          </div>
        </div>

        {/* 탭 + 검색 */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex bg-slate-100 rounded-lg p-1 gap-1">
            <button
              className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                tab === "places" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500"
              }`}
              onClick={() => setTab("places")}
            >
              <Building2 className="w-4 h-4" /> 병원 목록
            </button>
            <button
              className={`flex items-center gap-1.5 px-4 py-2 rounded-md text-sm font-medium transition-all ${
                tab === "users" ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500"
              }`}
              onClick={() => setTab("users")}
            >
              <UserCheck className="w-4 h-4" /> 유저 관리
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={tab === "places" ? "병원명 또는 주소 검색..." : "이름 또는 이메일 검색..."}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* 병원 목록 탭 */}
        {tab === "places" && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                    <th className="px-6 py-3 text-left font-semibold">병원명</th>
                    <th className="px-6 py-3 text-left font-semibold">주소</th>
                    <th className="px-6 py-3 text-right font-semibold">스냅샷</th>
                    <th className="px-6 py-3 text-right font-semibold">사용자</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPlaces.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-slate-800">{p.name}</td>
                      <td className="px-6 py-4 text-slate-500">{p.address ?? "-"}</td>
                      <td className="px-6 py-4 text-right text-slate-600">{p._count.rankingSnapshots}건</td>
                      <td className="px-6 py-4 text-right text-slate-600">{p._count.users}명</td>
                    </tr>
                  ))}
                  {filteredPlaces.length === 0 && (
                    <tr><td colSpan={4} className="px-6 py-8 text-center text-slate-400">
                      {search ? "검색 결과가 없습니다" : "등록된 병원이 없습니다"}
                    </td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 유저 관리 탭 */}
        {tab === "users" && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                    <th className="px-6 py-3 text-left font-semibold">이름</th>
                    <th className="px-6 py-3 text-left font-semibold">이메일</th>
                    <th className="px-6 py-3 text-left font-semibold">역할</th>
                    <th className="px-6 py-3 text-left font-semibold">병원</th>
                    <th className="px-6 py-3 text-left font-semibold">구독</th>
                    <th className="px-6 py-3 text-left font-semibold">가입일</th>
                    <th className="px-6 py-3 text-right font-semibold">관리</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((u) => {
                    const sub = u.subscription;
                    return (
                      <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4 font-semibold text-slate-800">{u.name}</td>
                        <td className="px-6 py-4 text-slate-500">{u.email}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-bold ${
                            u.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"
                          }`}>
                            {u.role === "admin" ? "관리자" : "의원"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-slate-500">{u.place?.name ?? "-"}</td>
                        <td className="px-6 py-4">
                          {sub ? (
                            <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-bold ${
                              sub.status === "active" ? "bg-emerald-100 text-emerald-700" :
                              sub.status === "trialing" ? "bg-amber-100 text-amber-700" :
                              "bg-slate-100 text-slate-500"
                            }`}>
                              {sub.plan} ({sub.status === "trialing" ? "체험" : sub.status === "active" ? "활성" : sub.status})
                            </span>
                          ) : (
                            <span className="text-slate-400 text-xs">없음</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-slate-400 text-xs">
                          {new Date(u.createdAt).toLocaleDateString("ko-KR")}
                        </td>
                        <td className="px-6 py-4 text-right">
                          {u.role !== "admin" && (
                            <div className="flex items-center justify-end gap-1">
                              {(!sub || sub.status !== "active") && (
                                <button
                                  onClick={async () => {
                                    await authFetch(`${API_BASE}/api/admin/users/${u.id}/subscription`, {
                                      method: "POST",
                                      headers: { "Content-Type": "application/json" },
                                      body: JSON.stringify({ plan: "pro", action: "activate" }),
                                    });
                                    fetchAdminData();
                                  }}
                                  className="px-2 py-1 text-xs font-medium bg-emerald-50 text-emerald-700 rounded hover:bg-emerald-100 transition-colors"
                                >
                                  Pro 활성화
                                </button>
                              )}
                              {sub?.status === "active" && (
                                <button
                                  onClick={async () => {
                                    await authFetch(`${API_BASE}/api/admin/users/${u.id}/subscription`, {
                                      method: "POST",
                                      headers: { "Content-Type": "application/json" },
                                      body: JSON.stringify({ plan: sub.plan, action: "cancel" }),
                                    });
                                    fetchAdminData();
                                  }}
                                  className="px-2 py-1 text-xs font-medium bg-red-50 text-red-600 rounded hover:bg-red-100 transition-colors"
                                >
                                  해지
                                </button>
                              )}
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {filteredUsers.length === 0 && (
                    <tr><td colSpan={7} className="px-6 py-8 text-center text-slate-400">
                      {search ? "검색 결과가 없습니다" : "등록된 유저가 없습니다"}
                    </td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
