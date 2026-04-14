import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * 미들웨어 — 현재 인증 없이 모든 페이지 접근 허용
 */
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [],
};
