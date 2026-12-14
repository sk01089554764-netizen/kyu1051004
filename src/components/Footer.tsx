import { PROJECT_INFO } from '../data/projectData';

export default function Footer() {
  return (
    <footer className="bg-[#120D06] text-[#EAE0C8]/65 border-t border-[#D4A74A]/25 py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#D4A74A]/20">
          <div>
            <p className="font-serif text-lg font-semibold text-[#F8E7BA] mb-1">
              {PROJECT_INFO.brand}
            </p>
            <p className="text-xs text-[#EAE0C8]/65">
              {PROJECT_INFO.location} · {PROJECT_INFO.developer} · 상담문의 {PROJECT_INFO.phone}
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-xs text-[#EAE0C8]/75" aria-label="하단 메뉴">
            <a href="#overview" className="hover:text-[#F0CE7A] transition-colors">
              사업개요
            </a>
            <a href="#location" className="hover:text-[#F0CE7A] transition-colors">
              광역위치도
            </a>
            <a href="#siteplan" className="hover:text-[#F0CE7A] transition-colors">
              단지배치도
            </a>
            <a href="#unittypes" className="hover:text-[#F0CE7A] transition-colors">
              세대타입
            </a>
            <a href="#register" className="hover:text-[#F0CE7A] transition-colors">
              관심고객등록
            </a>
          </nav>
        </div>

        <div className="pt-6 space-y-2 text-xs leading-relaxed text-[#EAE0C8]/50">
          <p>
            ※ 본 홈페이지에 사용된 투시도, 광역위치도, 단지배치도 및 평면도 등은 소비자의 이해를 돕기
            위해 제작된 자료이며, 실제 시공 및 인허가 과정에서 일부 변경될 수 있습니다.
          </p>
          <p>
            ※ 세대수, 면적, 입주예정일 및 세부 분양 조건은 입주자 모집공고문을 통해 최종
            확인하시기 바랍니다.
          </p>
          <p className="pt-2 text-[#EAE0C8]/45">
            © {new Date().getFullYear()} {PROJECT_INFO.brand}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
