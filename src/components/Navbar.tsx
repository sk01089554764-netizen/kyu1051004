import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigateRegister: () => void;
}

const NAV_LINKS = [
  { href: '#overview', label: '사업개요' },
  { href: '#location', label: '광역위치도' },
  { href: '#siteplan', label: '단지배치도' },
  { href: '#unittypes', label: '세대타입' },
  { href: '#register', label: '관심고객등록' },
];

export default function Navbar({ onNavigateRegister }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF4E4]/95 backdrop-blur-md border-b border-[#E6D5B0]'
          : 'bg-[#1A140B] border-b border-[#D4A74A]/20'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className={`font-serif text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 transition-colors ${
            scrolled ? 'text-[#241B0E]' : 'text-[#F8E7BA]'
          }`}
        >
          군산 경남아너스빌 디오션
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="주요 메뉴">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent transition-colors ${
                scrolled
                  ? 'text-[#5C4B32] hover:text-[#241B0E] hover:border-[#996D19]'
                  : 'text-[#F3E6C6]/85 hover:text-[#F8E7BA] hover:border-[#E7BE61]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onNavigateRegister}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              scrolled
                ? 'bg-[#996D19] hover:bg-[#825B12] text-white'
                : 'bg-gradient-to-r from-[#E8C268] to-[#CFA03F] hover:from-[#F0CE7A] hover:to-[#D8AC4D] text-[#1A140B]'
            }`}
          >
            관심고객 등록
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden p-2 rounded-md transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center ${
              scrolled ? 'text-[#241B0E] hover:bg-[#E6D5B0]/40' : 'text-[#F8E7BA] hover:bg-white/10'
            }`}
            aria-label={mobileOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF4E4] border-b border-[#E6D5B0] px-4 py-4">
          <nav className="flex flex-col divide-y divide-[#E6D5B0]" aria-label="모바일 메뉴">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-3 text-base font-medium text-[#241B0E] hover:text-[#996D19] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateRegister();
              }}
              className="w-full py-3 px-4 text-sm font-medium text-white bg-[#996D19] hover:bg-[#825B12] rounded-md transition-colors"
            >
              VIP 관심고객 등록하기
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
