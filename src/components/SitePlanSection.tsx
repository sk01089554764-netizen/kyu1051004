import { useState } from 'react';
import { Building2 } from 'lucide-react';

export default function SitePlanSection() {
  const [siteImgError, setSiteImgError] = useState(false);

  return (
    <section id="siteplan" className="py-20 lg:py-28 bg-[#FAF4E4] border-b border-[#E6D5B0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-medium text-[#996D19] mb-2">03. 단지배치도</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#241B0E] tracking-tight leading-snug mb-3">
            가로형 남향 위주 11개동 배치와
            <br />
            중앙광장·6대 커뮤니티 설계
          </h2>
          <p className="text-base text-[#5C4B32]">
            전북 군산시 조촌동 739-70 일원 101동~111동 · 총 873세대 단지배치도 원판입니다.
          </p>
        </div>

        {/* Full-Width Official Master Site Plan */}
        <div className="bg-[#FFFDF7] border border-[#E6D5B0] rounded-lg overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#E6D5B0] flex flex-wrap items-center justify-between gap-3 bg-[#FFFDF7]">
            <span className="text-xs sm:text-sm font-medium text-[#241B0E]">
              101동 ~ 111동 단지배치도 (교육자료 원판)
            </span>
            <div className="flex items-center gap-3 text-xs text-[#6E5B3D]">
              <span>가로형 남향조망권</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">총 873세대 (11개동)</span>
            </div>
          </div>

          <div className="relative bg-[#2B2010] flex items-center justify-center p-2 sm:p-4">
            {!siteImgError ? (
              <img
                src="/assets/pdf/siteplan_master.png"
                alt="군산 경남아너스빌 디오션 교육자료 원판 단지배치도"
                referrerPolicy="no-referrer"
                onError={() => setSiteImgError(true)}
                className="w-full h-auto max-h-[680px] object-contain"
              />
            ) : (
              <div className="w-full min-h-[380px] flex flex-col items-center justify-center p-8 text-[#E5D7B6]">
                <Building2 className="w-12 h-12 mb-3 text-[#E7BE61]" />
                <span className="text-sm font-medium">101동~111동 단지배치도</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
