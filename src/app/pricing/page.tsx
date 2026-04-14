"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getToken, getUser, authFetch } from "../lib/auth";
import {
  Check, ArrowLeft, Crown, Zap, Building2, CreditCard,
  Clock, AlertTriangle, Receipt, Loader2,
} from "lucide-react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
const PORTONE_STORE_ID = process.env.NEXT_PUBLIC_PORTONE_STORE_ID ?? "";
const PORTONE_CHANNEL_KEY = process.env.NEXT_PUBLIC_PORTONE_CHANNEL_KEY ?? "";

const PLANS = [
  {
    id: "basic",
    name: "Basic",
    nameKr: "베이직",
    price: "99,000",
    priceNum: 99000,
    icon: Zap,
    color: "blue",
    features: [
      "키워드 3개 트래킹",
      "경쟁사 5곳 비교",
      "주간 랭킹 리포트",
      "기본 대시보드",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    nameKr: "프로",
    price: "199,000",
    priceNum: 199000,
    icon: Crown,
    color: "indigo",
    popular: true,
    features: [
      "키워드 10개 트래킹",
      "경쟁사 20곳 비교",
      "일간 랭킹 리포트",
      "트래픽 분석 대시보드",
      "카카오톡 알림 연동",
      "우선 지원",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    nameKr: "엔터프라이즈",
    price: "499,000",
    priceNum: 499000,
    icon: Building2,
    color: "slate",
    features: [
      "키워드 50개 트래킹",
      "경쟁사 100곳 비교",
      "실시간 랭킹 모니터링",
      "맞춤형 대시보드",
      "프랜차이즈 멀티 지점 관리",
      "전담 매니저 배정",
      "API 접근 권한",
    ],
  },
];

type SubData = {
  plan?: string;
  status?: string;
  trialEndsAt?: string;
  trialDaysLeft?: number;
};

type PaymentRecord = {
  id: string;
  orderId: string;
  amount: number;
  status: string;
  plan: string;
  paidAt: string | null;
  createdAt: string;
};

export default function PricingPage() {
  const router = useRouter();
  const [sub, setSub] = useState<SubData | null>(null);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<"plans" | "history">("plans");

  useEffect(() => {
    if (!getToken()) return;

    authFetch(`${API_BASE}/api/subscription`)
      .then((r) => r.json())
      .then((data) => setSub(data))
      .catch(() => {});

    authFetch(`${API_BASE}/api/payment/history`)
      .then((r) => r.json())
      .then((data) => { if (Array.isArray(data)) setPayments(data); })
      .catch(() => {});
  }, []);

  // 포트원 SDK 동적 로드
  useEffect(() => {
    if (document.getElementById("portone-sdk")) return;
    const script = document.createElement("script");
    script.id = "portone-sdk";
    script.src = "https://cdn.portone.io/v2/browser-sdk.js";
    script.async = true;
    document.head.appendChild(script);
  }, []);

  async function handlePayment(planId: string) {
    if (!getToken()) { router.push("/login"); return; }

    setLoading(planId);
    setError(null);

    try {
      // 1. 서버에서 주문 준비
      const prepRes = await authFetch(`${API_BASE}/api/payment/prepare`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planId }),
      });

      if (!prepRes.ok) {
        const err = await prepRes.json().catch(() => ({}));
        throw new Error(err.message ?? "결제 준비 실패");
      }

      const { orderId, amount, orderName } = await prepRes.json();
      const user = getUser();

      // 2. 포트원 결제창 호출
      const PortOne = (window as any).PortOne;
      if (!PortOne) throw new Error("결제 모듈을 불러오는 중입니다. 잠시 후 다시 시도해주세요.");

      const paymentResponse = await PortOne.requestPayment({
        storeId: PORTONE_STORE_ID,
        channelKey: PORTONE_CHANNEL_KEY,
        paymentId: `payment-${orderId}`,
        orderName,
        totalAmount: amount,
        currency: "KRW",
        payMethod: "CARD",
        customer: {
          email: user?.email,
          fullName: user?.name,
        },
        redirectUrl: `${window.location.origin}/pricing?status=success&plan=${planId}`,
      });

      if (paymentResponse.code) {
        // 사용자가 결제를 취소한 경우
        if (paymentResponse.code === "FAILURE_TYPE_PG" || paymentResponse.message?.includes("취소")) {
          setLoading(null);
          return;
        }
        throw new Error(paymentResponse.message ?? "결제 실패");
      }

      // 3. 서버에 결제 확인 요청
      const confirmRes = await authFetch(`${API_BASE}/api/payment/confirm`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentId: paymentResponse.paymentId,
          orderId,
          plan: planId,
        }),
      });

      if (!confirmRes.ok) {
        const err = await confirmRes.json().catch(() => ({}));
        throw new Error(err.message ?? "결제 확인 실패");
      }

      // 성공
      setSub({ plan: planId, status: "active" });
      router.push("/");
    } catch (err: any) {
      setError(err.message ?? "결제 처리 중 오류가 발생했습니다.");
    }
    setLoading(null);
  }

  async function handleTrial() {
    if (!getToken()) { router.push("/login"); return; }

    setLoading("trial");
    try {
      await authFetch(`${API_BASE}/api/subscription/trial`, { method: "POST" });
      setSub({ plan: "basic", status: "trialing" });
      router.push("/");
    } catch {}
    setLoading(null);
  }

  const colorMap: Record<string, { bg: string; border: string; btn: string; icon: string }> = {
    blue: { bg: "bg-blue-50", border: "border-blue-200", btn: "bg-blue-600 hover:bg-blue-700", icon: "text-blue-500" },
    indigo: { bg: "bg-indigo-50", border: "border-indigo-200", btn: "bg-indigo-600 hover:bg-indigo-700", icon: "text-indigo-500" },
    slate: { bg: "bg-slate-50", border: "border-slate-300", btn: "bg-slate-800 hover:bg-slate-900", icon: "text-slate-500" },
  };

  const statusLabel = (s: string) => {
    switch (s) {
      case "trialing": return "무료 체험 중";
      case "active": return "활성";
      case "past_due": return "만료";
      case "cancelled": return "해지됨";
      default: return s;
    }
  };

  const statusColor = (s: string) => {
    switch (s) {
      case "trialing": return "bg-amber-100 text-amber-700";
      case "active": return "bg-emerald-100 text-emerald-700";
      case "past_due": return "bg-red-100 text-red-700";
      case "cancelled": return "bg-slate-100 text-slate-500";
      default: return "bg-slate-100 text-slate-500";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      <header className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-4">
        <button onClick={() => router.push("/")} className="text-slate-400 hover:text-slate-600 mb-4 flex items-center gap-1 text-sm">
          <ArrowLeft className="w-4 h-4" /> 대시보드
        </button>

        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">요금제 선택</h1>
          <p className="text-slate-500 max-w-lg mx-auto text-sm sm:text-base">
            14일 무료 체험으로 시작하세요. 언제든지 업그레이드하거나 해지할 수 있습니다.
          </p>

          {/* 현재 구독 상태 */}
          {sub?.plan && sub.status && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-slate-200 shadow-sm">
              <span className="text-sm text-slate-500">현재:</span>
              <span className="text-sm font-bold text-indigo-600">{sub.plan.toUpperCase()}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor(sub.status)}`}>
                {statusLabel(sub.status)}
                {sub.status === "trialing" && sub.trialDaysLeft != null && ` (${sub.trialDaysLeft}일 남음)`}
              </span>
            </div>
          )}

          {/* 만료/해지 경고 배너 */}
          {sub?.status && (sub.status === "past_due" || sub.status === "cancelled") && (
            <div className="mt-4 max-w-lg mx-auto flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-100 rounded-lg">
              <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
              <p className="text-sm text-red-600">
                {sub.status === "past_due"
                  ? "구독이 만료되었습니다. 아래에서 플랜을 선택하여 결제해주세요."
                  : "구독이 해지되었습니다. 다시 시작하려면 플랜을 선택하세요."}
              </p>
            </div>
          )}

          {/* 무료 체험 시작 (구독 없는 경우) */}
          {sub?.status === "none" && (
            <button
              onClick={handleTrial}
              disabled={loading === "trial"}
              className="mt-4 px-6 py-2.5 bg-emerald-600 text-white text-sm font-medium rounded-lg hover:bg-emerald-700 disabled:opacity-50 transition-colors"
            >
              {loading === "trial" ? "처리 중..." : "14일 무료 체험 시작"}
            </button>
          )}
        </div>

        {/* 탭 */}
        <div className="flex justify-center gap-1 bg-slate-100 rounded-lg p-1 max-w-xs mx-auto">
          <button
            onClick={() => setTab("plans")}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all flex items-center justify-center gap-1.5 ${
              tab === "plans" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" /> 요금제
          </button>
          <button
            onClick={() => setTab("history")}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all flex items-center justify-center gap-1.5 ${
              tab === "history" ? "bg-white text-blue-600 shadow-sm" : "text-slate-500"
            }`}
          >
            <Receipt className="w-3.5 h-3.5" /> 결제 내역
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        {/* 에러 메시지 */}
        {error && (
          <div className="max-w-lg mx-auto mb-6 flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-100 rounded-lg">
            <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {tab === "plans" ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANS.map((plan) => {
              const c = colorMap[plan.color];
              const isCurrent = sub?.plan === plan.id && sub?.status === "active";
              const Icon = plan.icon;

              return (
                <div
                  key={plan.id}
                  className={`relative rounded-2xl border-2 p-6 transition-all ${
                    plan.popular ? `${c.border} shadow-lg scale-[1.02]` : "border-slate-100 shadow-sm"
                  } bg-white`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full">
                      인기
                    </div>
                  )}

                  <div className={`w-10 h-10 rounded-xl ${c.bg} ${c.icon} flex items-center justify-center mb-4`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">{plan.nameKr}</h3>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-slate-900">{plan.price}</span>
                    <span className="text-sm text-slate-400">원/월</span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handlePayment(plan.id)}
                    disabled={isCurrent || loading === plan.id}
                    className={`mt-6 w-full py-2.5 text-sm font-medium rounded-lg transition-colors text-white flex items-center justify-center gap-2 ${
                      isCurrent ? "bg-slate-300 cursor-default" : c.btn
                    } disabled:opacity-60`}
                  >
                    {loading === plan.id ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> 결제 중...</>
                    ) : isCurrent ? (
                      "현재 플랜"
                    ) : (
                      <><CreditCard className="w-4 h-4" /> 결제하기</>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          /* 결제 내역 탭 */
          <div className="max-w-2xl mx-auto">
            {payments.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center">
                <Receipt className="w-10 h-10 text-slate-200 mx-auto mb-3" />
                <p className="text-sm text-slate-400">결제 내역이 없습니다</p>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                <div className="divide-y divide-slate-100">
                  {payments.map((p) => (
                    <div key={p.id} className="px-6 py-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          p.status === "PAID" ? "bg-emerald-50 text-emerald-500" :
                          p.status === "REFUNDED" ? "bg-amber-50 text-amber-500" :
                          "bg-red-50 text-red-500"
                        }`}>
                          <CreditCard className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-800">
                            {p.plan.toUpperCase()} 플랜
                          </p>
                          <p className="text-xs text-slate-400">
                            {p.paidAt ? new Date(p.paidAt).toLocaleDateString("ko-KR") : new Date(p.createdAt).toLocaleDateString("ko-KR")}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-slate-800">
                          {p.amount.toLocaleString()}원
                        </p>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          p.status === "PAID" ? "bg-emerald-100 text-emerald-700" :
                          p.status === "REFUNDED" ? "bg-amber-100 text-amber-700" :
                          "bg-red-100 text-red-700"
                        }`}>
                          {p.status === "PAID" ? "결제 완료" :
                           p.status === "REFUNDED" ? "환불됨" :
                           p.status === "CANCELLED" ? "취소됨" : p.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
