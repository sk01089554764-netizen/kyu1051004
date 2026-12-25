import { useState } from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import { PROJECT_INFO } from '../data/projectData';

interface HeroSectionProps {
  onNavigateRegister: () => void;
}

export default function HeroSection({ onNavigateRegister }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="bg-[#1A140B] text-white">
      {/* Primary Hero Banner */}
      <div className="relative min-h-[560px] lg:min-h-[640px] flex items-end overflow-hidden">
        {/* Background Media with Fallback */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#2B2010] via-[#1A140B] to-[#362712]">
          {!imgError ? (
            <img
              src="/src/assets/images/hero_honorsville_exterior_1797222345348.jpg"
              alt="군산 경남아너스빌 디오션 단지 외관 투시도"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover object-center opacity-85"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#D4A74A]/25">
              <Building2 className="w-20 h-20" />
            </div>
          )}
          {/* Warm Golden-Bronze Scrim for high contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1A140B] via-[#1A140B]/58 to-[#241A0C]/35"
          />
        </div>

        {/* Hero Copy Overlay */}
        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-6 pt-24 pb-16 lg:pb-20">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#F0CE7A] tracking-wide mb-4">
              {PROJECT_INFO.location} · {PROJECT_INFO.developer}
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.18] tracking-tight text-white mb-5">
              군산 디오션의 중심,
              <br />
              <span className="text-[#F5DC93]">황금빛 품격</span>을 입은 경남아너스빌
            </h1>
            <p className="text-base sm:text-lg text-[#F5ECD4]/85 leading-relaxed max-w-xl mb-6">
              롯데몰 350m 도보 7분, 조촌동과 디오션시티를 아우르는 핵심 입지에
              지하 5층~지상 29층 11개동 · 총 873세대 중대형 랜드마크가 완성됩니다.
            </p>

            <div className="mb-8 inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 bg-[#1A140B]/85 border border-[#E2B757]/55 border-l-4 border-l-[#E8C268] rounded-r-md px-5 py-3 backdrop-blur-xs">
              <span className="text-xs font-semibold text-[#F5DC93] tracking-wider">
                긴급공지
              </span>
              <span className="font-serif text-lg sm:text-xl font-semibold text-white tabular-nums">
                입주 잔금 최대 1억원 2년동안 무이자
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onNavigateRegister}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#1A140B] bg-gradient-to-r from-[#E8C268] to-[#CFA03F] hover:from-[#F0CE7A] hover:to-[#D8AC4D] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0CE7A]"
              >
                <span>VIP 관심고객 등록하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#overview"
                className="text-sm font-medium text-[#F5DC93] hover:text-white underline underline-offset-4 decoration-[#D4A74A]/50 hover:decoration-white transition-colors whitespace-nowrap py-2"
              >
                사업개요 및 입지 살펴보기
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Key Metrics Strip */}
      <div className="border-t border-[#D4A74A]/25 bg-[#231A0D]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#D4A74A]/20">
            {PROJECT_INFO.summaryMetrics.map((metric) => (
              <div key={metric.label} className="py-6 px-4 sm:px-6 first:pl-0 last:pr-0">
                <p className="text-xs font-medium text-[#E7BE61] mb-1.5">{metric.label}</p>
                <p className="font-serif text-2xl sm:text-[26px] font-semibold text-[#FFF8E6] tabular-nums tracking-tight mb-1">
                  {metric.value}
                </p>
                <p className="text-xs text-[#E5D7B6]/75">{metric.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
