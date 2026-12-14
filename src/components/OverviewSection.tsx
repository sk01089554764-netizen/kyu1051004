import { useState } from 'react';
import { Trees } from 'lucide-react';
import { BRAND_CREDENTIALS, COMMUNITY_FACILITIES, OVERVIEW_ROWS } from '../data/projectData';

export default function OverviewSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="overview" className="py-20 lg:py-28 bg-[#FAF4E4] border-b border-[#E6D5B0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12 lg:mb-16">
          <p className="text-sm font-medium text-[#996D19] mb-2">01. 사업개요</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#241B0E] tracking-tight leading-snug mb-4">
            조촌동 739-70번지 일원,
            <br />
            873세대 디오션 프리미엄 랜드마크
          </h2>
          <p className="text-base text-[#5C4B32] leading-relaxed">
            70년 건설명가 SM경남기업㈜이 시행·시공하고 2026년 05월 입주 예정인 군산 경남아너스빌
            디오션의 건축 개요와 특화 커뮤니티 구성을 안내합니다.
          </p>
        </div>

        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-14">
          {/* Left: Clean Architectural Spec Table */}
          <div className="lg:col-span-7 bg-[#FFFDF7] border border-[#E6D5B0] rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-[#241B0E] pb-4 border-b border-[#996D19]">
                건축 및 사업 개요
              </h3>
              <dl className="divide-y divide-[#EBDCBA]">
                {OVERVIEW_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
                  >
                    <dt className="sm:col-span-4 text-sm font-medium text-[#7A633C]">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-8 text-sm sm:text-[15px] font-medium text-[#241B0E] tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <p className="pt-5 mt-4 border-t border-[#EBDCBA] text-xs text-[#6E5B3D]">
              ※ 상기 사업개요 및 세대수·면적·입주예정일 등은 실시설계 및 인허가 과정에 따라 일부
              변동될 수 있습니다.
            </p>
          </div>

          {/* Right: Landscape Showcase + Key Market Note */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative flex-1 min-h-[300px] lg:min-h-0 rounded-lg overflow-hidden border border-[#E6D5B0] bg-[#EFE3C4]">
              {!imgError ? (
                <img
                  src="/src/assets/images/overview_landscape_park_1797222344882.jpg"
                  alt="군산 경남아너스빌 디오션 중앙광장 및 조경 공간"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-[#6E5B3D]">
                  <Trees className="w-12 h-12 mb-3 text-[#996D19]" />
                  <span className="text-sm font-medium">단지 중앙광장 및 테마 조경</span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A140B]/90 via-[#1A140B]/45 to-transparent p-6">
                <p className="text-xs font-medium text-[#F0CE7A] mb-1">
                  가로형 배치 · 전방 1km 내 10층 이상 건물 無
                </p>
                <p className="text-sm sm:text-base font-medium text-white">
                  토성산 그린뷰와 도심 시티뷰를 아우르는 중앙광장 &amp; 6대 커뮤니티
                </p>
              </div>
            </div>

            {/* Competitive Highlight Strip */}
            <div className="bg-[#FFFDF7] border border-[#E6D5B0] rounded-lg p-5 grid grid-cols-2 divide-x divide-[#EBDCBA]">
              <div className="pr-4">
                <p className="text-xs font-medium text-[#7A633C] mb-1">평균 분양 평당가</p>
                <p className="font-serif text-xl sm:text-2xl font-semibold text-[#996D19] tabular-nums">
                  약 1,120.5만원
                </p>
                <p className="text-xs text-[#5C4B32] mt-0.5">전용 84㎡ 중심 실속 분양가</p>
              </div>
              <div className="pl-4">
                <p className="text-xs font-medium text-[#7A633C] mb-1">실거래 선호 입지</p>
                <p className="font-serif text-xl sm:text-2xl font-semibold text-[#241B0E]">
                  조촌 · 디오션
                </p>
                <p className="text-xs text-[#6E5B3D] mt-0.5">2024년 군산 분양권 거래 최상위권</p>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Community Facilities Summary */}
        <div className="bg-[#FFFDF7] border border-[#E6D5B0] rounded-lg p-6 sm:p-8 mb-14">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[#EBDCBA]">
            <h3 className="text-lg font-semibold text-[#241B0E]">
              단지 내 6대 특화 커뮤니티 및 근린생활시설
            </h3>
            <span className="text-xs text-[#6E5B3D]">
              근린생활시설 2개소 · 어린이놀이터 3곳 · 유아놀이터 · 주민운동시설 2곳 포함
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
            {COMMUNITY_FACILITIES.map((item) => (
              <div key={item.no} className="flex items-start gap-3">
                <span className="font-mono text-xs font-semibold text-[#996D19] tabular-nums mt-0.5">
                  {item.no}
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#241B0E]">{item.name}</p>
                  <p className="text-xs text-[#5C4B32] mt-0.5 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3-Column Editorial Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-[#E6D5B0]">
          {BRAND_CREDENTIALS.map((item) => (
            <div key={item.index} className="space-y-2.5">
              <span className="font-mono text-sm font-medium text-[#996D19] tabular-nums block">
                {item.index}
              </span>
              <h3 className="text-lg font-semibold text-[#241B0E] leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-[#5C4B32] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
