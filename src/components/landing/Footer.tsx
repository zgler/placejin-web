import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative bg-[#0f0a04] border-t border-amber-700/10">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Image src="/logo2.png" alt="플레이스 진" width={240} height={60} className="h-10 sm:h-14 w-auto object-contain" />
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-xs text-amber-200/30">
            <a href="#" className="hover:text-amber-200/60 transition-colors">이용약관</a>
            <a href="#" className="hover:text-amber-200/60 transition-colors">개인정보처리방침</a>
          </div>
        </div>

        {/* 사업자 정보 */}
        <div className="mt-8 pt-6 border-t border-amber-700/10 space-y-1.5 text-center sm:text-left">
          <p className="text-xs text-amber-200/40">
            <span className="font-medium text-amber-200/55">상호명</span>&nbsp;(주)유심 &nbsp;|&nbsp;
            <span className="font-medium text-amber-200/55">대표자</span> 고미정
          </p>
          <p className="text-xs text-amber-200/40">
            <span className="font-medium text-amber-200/55">사업장 소재지</span> 경기도 의정부시 호암로 220-14, 상현빌딩 201호
          </p>
          <p className="text-xs text-amber-200/40">
            <span className="font-medium text-amber-200/55">대표 전화</span>&nbsp;010-4332-1260 &nbsp;|&nbsp;
            <span className="font-medium text-amber-200/55">이메일</span> placejin@gmail.com
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-amber-700/10 text-center">
          <p className="text-xs text-amber-200/20">
            &copy; {new Date().getFullYear()} 플레이스 진 (Place Jin). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
