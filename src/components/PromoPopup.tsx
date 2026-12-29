import { useEffect } from 'react';
import { Phone, X, ArrowRight } from 'lucide-react';

interface PromoPopupProps {
  isOpen: boolean;
  onClose: (hideForToday?: boolean) => void;
  onNavigateRegister: () => void;
}

export default function PromoPopup({
  isOpen,
  onClose,
  onNavigateRegister,
}: PromoPopupProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#140E06]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-popup-title"
      onClick={() => onClose(false)}
    >
      <div
        className="relative w-full max-w-[310px] bg-[#1A140B] text-white border border-[#E2B757]/55 rounded-lg overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Header */}
        <div className="px-4 py-3 border-b border-[#D4A74A]/25 flex items-start justify-between gap-2 bg-gradient-to-b from-[#291F0F] to-[#1A140B]">
          <div>
            <p className="text-[10px] font-medium text-[#F0CE7A] tracking-wide mb-0.5">
              군산 경남아너스빌 디오션 · 특별 분양 혜택
            </p>
            <h2
              id="promo-popup-title"
              className="font-serif text-base font-semibold text-white leading-snug"
            >
              선착순 특별 금융혜택 안내
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onClose(false)}
            aria-label="팝업 닫기"
            className="p-1.5 -mr-1.5 -mt-0.5 text-[#EAE0C8]/70 hover:text-white hover:bg-white/10 rounded-md transition-colors cursor-pointer min-w-[32px] min-h-[32px] flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main Benefits Content */}
        <div className="px-4 py-3.5 space-y-2.5">
          {/* Urgent Notice Highlight */}
          <div className="bg-[#33220E] border border-[#E8C268]/75 rounded-md px-3 py-2.5 text-center">
            <p className="text-[10px] font-semibold text-[#F5DC93] tracking-widest mb-0.5">
              긴급공지
            </p>
            <p className="font-serif text-[15px] font-semibold text-white tracking-tight leading-snug">
              입주 잔금 최대 <span className="text-[#F5DC93] tabular-nums">1억원</span>
              <br />
              <span className="text-[#F5DC93] tabular-nums">2년동안</span> 무이자
            </p>
          </div>

          <div className="bg-[#251C0E] border border-[#D4A74A]/35 rounded-md px-3.5 py-2.5 space-y-2">
            <div className="pb-2 border-b border-[#D4A74A]/20">
              <p className="text-[10px] font-medium text-[#F0CE7A] mb-0.5">혜택 01</p>
              <p className="font-serif text-[15px] font-semibold text-white tracking-tight">
                입주지원금 <span className="text-[#F5DC93] tabular-nums">2,000만원</span> 지급
              </p>
            </div>

            <div>
              <p className="text-[10px] font-medium text-[#F0CE7A] mb-0.5">혜택 02</p>
              <p className="font-serif text-[15px] font-semibold text-white tracking-tight">
                잔금유예 <span className="text-[#F5DC93] tabular-nums">6개월</span>
              </p>
            </div>
          </div>

          <p className="text-[10px] text-[#EAE0C8]/65 leading-snug">
            ※ 선착순 한정 혜택으로 조기 마감될 수 있으며, 세부 조건은 상담 시 안내해 드립니다.
          </p>

          {/* Consultation Number Block */}
          <div className="pt-2 border-t border-[#D4A74A]/25 text-center space-y-2">
            <div>
              <p className="text-[10px] font-medium text-[#EAE0C8]/75 mb-0.5">상담문의</p>
              <a
                href="tel:1533-6993"
                className="inline-flex items-center justify-center gap-1.5 font-serif text-xl font-semibold text-[#F5DC93] hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" />
                <span>1533-6993</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose(false);
                onNavigateRegister();
              }}
              className="w-full py-2 px-3 bg-gradient-to-r from-[#E8C268] to-[#CFA03F] hover:from-[#F0CE7A] hover:to-[#D8AC4D] text-[#1A140B] text-xs font-semibold rounded-md transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>VIP 관심고객 등록하기</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Dismiss Controls */}
        <div className="px-4 py-2 bg-[#120D06] border-t border-[#D4A74A]/20 flex items-center justify-between text-[11px] text-[#EAE0C8]/75">
          <button
            type="button"
            onClick={() => onClose(true)}
            className="hover:text-white transition-colors py-1 px-0.5 cursor-pointer"
          >
            오늘 하루 보지 않기
          </button>
          <button
            type="button"
            onClick={() => onClose(false)}
            className="font-medium text-[#F5DC93] hover:text-white transition-colors py-1 px-1.5 cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}
