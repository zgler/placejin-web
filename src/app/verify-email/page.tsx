"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { getToken, authFetch } from "../lib/auth";
import { Mail, ArrowRight, RefreshCw } from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export default function VerifyEmailPage() {
  const router = useRouter();
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!getToken()) router.replace("/login");
  }, [router]);

  function handleChange(index: number, value: string) {
    if (value.length > 1) value = value.slice(-1);
    if (!/^\d*$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);
    setError(null);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent) {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted.length === 6) {
      setCode(pasted.split(""));
      inputRefs.current[5]?.focus();
    }
  }

  async function handleVerify() {
    const fullCode = code.join("");
    if (fullCode.length !== 6) {
      setError("6자리 코드를 모두 입력해 주세요.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await authFetch(`${API_BASE}/api/auth/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: fullCode }),
      });
      if (res.ok) {
        setSuccess(true);
        setTimeout(() => router.push("/"), 1500);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error?.message ?? "인증에 실패했습니다.");
      }
    } catch {
      setError("서버 연결에 실패했습니다.");
    }
    setLoading(false);
  }

  async function handleResend() {
    setResending(true);
    setError(null);
    try {
      const res = await authFetch(`${API_BASE}/api/auth/resend-code`, { method: "POST" });
      if (res.ok) {
        setError(null);
        setCode(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
      } else {
        const data = await res.json().catch(() => ({}));
        setError(data.error?.message ?? "재발송에 실패했습니다.");
      }
    } catch {
      setError("서버 연결에 실패했습니다.");
    }
    setResending(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-8 max-w-md w-full text-center">
        <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-6">
          <Mail className="w-7 h-7" />
        </div>

        {success ? (
          <>
            <h2 className="text-xl font-bold text-slate-800 mb-2">인증 완료!</h2>
            <p className="text-slate-500 text-sm">대시보드로 이동합니다...</p>
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold text-slate-800 mb-2">이메일 인증</h2>
            <p className="text-slate-500 text-sm mb-8">
              가입하신 이메일로 발송된 6자리 인증 코드를 입력해 주세요.
            </p>

            <div className="flex justify-center gap-2 mb-6" onPaste={handlePaste}>
              {code.map((digit, i) => (
                <input
                  key={i}
                  ref={(el) => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  className="w-12 h-14 text-center text-2xl font-bold border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                />
              ))}
            </div>

            {error && (
              <p className="text-red-500 text-sm mb-4">{error}</p>
            )}

            <button
              onClick={handleVerify}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors mb-4"
            >
              {loading ? "확인 중..." : "인증하기"}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>

            <div className="flex items-center justify-between">
              <button
                onClick={() => router.push("/")}
                className="text-sm text-slate-400 hover:text-slate-600 transition-colors"
              >
                나중에 하기
              </button>
              <button
                onClick={handleResend}
                disabled={resending}
                className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${resending ? "animate-spin" : ""}`} />
                코드 재발송
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
