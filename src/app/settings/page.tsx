"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getToken, getUser, authFetch, clearAuth } from "../lib/auth";
import { ArrowLeft, User, Lock, Building2, Save, CheckCircle, AlertCircle } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

type Place = { id: string; name: string; address: string | null };

export default function SettingsPage() {
  const router = useRouter();
  const user = getUser();

  const [name, setName] = useState(user?.name ?? "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [places, setPlaces] = useState<Place[]>([]);
  const [selectedPlaceId, setSelectedPlaceId] = useState(user?.placeId ?? "");
  const [placeSearch, setPlaceSearch] = useState("");
  const [placeSearchError, setPlaceSearchError] = useState<string | null>(null);

  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!getToken()) { router.replace("/login"); return; }
  }, [router]);

  function showMsg(type: "ok" | "err", text: string) {
    setMsg({ type, text });
    setTimeout(() => setMsg(null), 4000);
  }

  async function handleProfileSave() {
    if (!name.trim()) return showMsg("err", "이름을 입력해주세요.");
    setSaving(true);
    try {
      const res = await authFetch(`${API_BASE}/api/auth/profile`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() }),
      });
      if (res.ok) {
        const data = await res.json();
        // localStorage 유저 정보 업데이트
        const stored = getUser();
        if (stored) {
          localStorage.setItem("placejin_user", JSON.stringify({ ...stored, name: data.name }));
        }
        showMsg("ok", "프로필이 저장되었습니다.");
      } else {
        const err = await res.json().catch(() => ({}));
        showMsg("err", err.error?.message ?? "프로필 저장 실패");
      }
    } catch {
      showMsg("err", "서버 연결 실패");
    }
    setSaving(false);
  }

  async function handlePasswordChange() {
    if (!currentPassword) return showMsg("err", "현재 비밀번호를 입력해주세요.");
    if (newPassword.length < 6) return showMsg("err", "새 비밀번호는 6자 이상이어야 합니다.");
    if (newPassword !== confirmPassword) return showMsg("err", "새 비밀번호가 일치하지 않습니다.");
    setSaving(true);
    try {
      const res = await authFetch(`${API_BASE}/api/auth/password`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      if (res.ok) {
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        showMsg("ok", "비밀번호가 변경되었습니다.");
      } else {
        const err = await res.json().catch(() => ({}));
        showMsg("err", err.error?.message ?? "비밀번호 변경 실패");
      }
    } catch {
      showMsg("err", "서버 연결 실패");
    }
    setSaving(false);
  }

  async function handleSearchPlace() {
    if (!placeSearch.trim()) return;
    setPlaceSearchError(null);
    try {
      const res = await fetch(`${API_BASE}/api/places/search?q=${encodeURIComponent(placeSearch.trim())}`);
      if (res.ok) {
        const data = await res.json();
        setPlaces(data);
        if (data.length === 0) setPlaceSearchError("검색 결과가 없습니다.");
      } else {
        setPlaceSearchError("검색에 실패했습니다.");
      }
    } catch (err) {
      console.error("병원 검색 오류:", err);
      setPlaceSearchError("서버에 연결할 수 없습니다.");
    }
  }

  async function handlePlaceChange() {
    if (!selectedPlaceId) return showMsg("err", "병원을 선택해주세요.");
    setSaving(true);
    try {
      const res = await authFetch(`${API_BASE}/api/auth/place`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ placeId: selectedPlaceId }),
      });
      if (res.ok) {
        const data = await res.json();
        const stored = getUser();
        if (stored) {
          localStorage.setItem("placejin_user", JSON.stringify({ ...stored, placeId: data.placeId }));
        }
        showMsg("ok", "병원이 변경되었습니다.");
      } else {
        const err = await res.json().catch(() => ({}));
        showMsg("err", err.error?.message ?? "병원 변경 실패");
      }
    } catch {
      showMsg("err", "서버 연결 실패");
    }
    setSaving(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-3">
          <button onClick={() => router.push("/")} className="text-slate-400 hover:text-slate-600">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-bold text-slate-800">설정</h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* 알림 메시지 */}
        {msg && (
          <div className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium ${
            msg.type === "ok" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700"
          }`}>
            {msg.type === "ok" ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            {msg.text}
          </div>
        )}

        {/* 프로필 편집 */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-center gap-2 mb-5">
            <User className="w-5 h-5 text-blue-500" />
            <h2 className="text-base font-bold text-slate-800">프로필</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">이메일</label>
              <input
                type="email"
                value={user?.email ?? ""}
                disabled
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-400"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">이름</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              onClick={handleProfileSave}
              disabled={saving}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              <Save className="w-4 h-4" />
              저장
            </button>
          </div>
        </section>

        {/* 비밀번호 변경 */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Lock className="w-5 h-5 text-orange-500" />
            <h2 className="text-base font-bold text-slate-800">비밀번호 변경</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">현재 비밀번호</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">새 비밀번호</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="6자 이상"
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1.5">새 비밀번호 확인</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              onClick={handlePasswordChange}
              disabled={saving}
              className="flex items-center gap-1.5 px-4 py-2 bg-orange-600 text-white text-sm font-medium rounded-lg hover:bg-orange-700 disabled:opacity-50 transition-colors"
            >
              <Lock className="w-4 h-4" />
              비밀번호 변경
            </button>
          </div>
        </section>

        {/* 병원 변경 */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Building2 className="w-5 h-5 text-indigo-500" />
            <h2 className="text-base font-bold text-slate-800">병원 연결</h2>
          </div>
          <p className="text-xs text-slate-400 mb-4">현재 연결된 병원의 데이터를 기준으로 대시보드가 표시됩니다.</p>
          <div className="space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={placeSearch}
                onChange={(e) => setPlaceSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearchPlace()}
                placeholder="병원명 검색..."
                className="flex-1 px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSearchPlace}
                className="px-4 py-2.5 bg-slate-100 text-slate-600 text-sm font-medium rounded-lg hover:bg-slate-200 transition-colors"
              >
                검색
              </button>
            </div>
            {placeSearchError && (
              <p className="text-sm text-red-400">{placeSearchError}</p>
            )}
            {places.length > 0 && (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {places.map((p) => (
                  <label
                    key={p.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                      selectedPlaceId === p.id ? "border-indigo-300 bg-indigo-50" : "border-slate-100 hover:bg-slate-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="place"
                      checked={selectedPlaceId === p.id}
                      onChange={() => setSelectedPlaceId(p.id)}
                      className="accent-indigo-600"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{p.name}</p>
                      <p className="text-xs text-slate-400">{p.address ?? ""}</p>
                    </div>
                  </label>
                ))}
              </div>
            )}
            <button
              onClick={handlePlaceChange}
              disabled={saving || !selectedPlaceId}
              className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
            >
              <Building2 className="w-4 h-4" />
              병원 변경
            </button>
          </div>
        </section>

        {/* 로그아웃 */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <button
            onClick={() => { clearAuth(); router.replace("/login"); }}
            className="w-full py-2.5 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
          >
            로그아웃
          </button>
        </section>
      </main>
    </div>
  );
}
