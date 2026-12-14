import { useState, useMemo } from 'react';
import { MapPin, Navigation, Map as MapIcon } from 'lucide-react';
import { LANDMARKS, LandmarkItem } from '../data/projectData';

type CategoryFilter = '전체' | LandmarkItem['category'];
type PdfMapTab = 'p23' | 'wide' | 'school';

const CATEGORIES: CategoryFilter[] = ['전체', '생활', '교육', '교통', '자연·행정'];

const CATEGORY_COLORS: Record<LandmarkItem['category'], string> = {
  교통: '#8C6214',
  교육: '#6B5218',
  생활: '#A67519',
  '자연·행정': '#5C461B',
};

const PDF_MAP_TABS: {
  id: PdfMapTab;
  label: string;
  src: string;
  alt: string;
  caption: string;
}[] = [
  {
    id: 'p23',
    label: '광역위치도 (23p)',
    src: '/assets/pdf/location_p23.png',
    alt: '군산 경남아너스빌 디오션 교육자료 23페이지 광역위치도 및 주변 전경',
    caption: '남동 토성산 그린뷰 · 남서 시티뷰 · 롯데몰 350m(도보 7분) · 군산전북대병원 1.8km(자차 10분 이내)',
  },
  {
    id: 'wide',
    label: '광역교통망 (21p)',
    src: '/assets/pdf/location_wide.png',
    alt: '군산 경남아너스빌 디오션 교육자료 21페이지 광역교통망 지도',
    caption: '서해안고속도로 군산IC · KTX/SRT 익산역 30분 · 전주 40분 · 서천 20분 · 새만금·군산 국가산단',
  },
  {
    id: 'school',
    label: '학군입지 (24p)',
    src: '/assets/pdf/location_school.png',
    alt: '군산 경남아너스빌 디오션 교육자료 24페이지 학군입지 지도',
    caption: '군산경포초 배정 도보 10분(645m) · 군산제일중·군산제일고 도보 약 15분 안심 통학권',
  },
];

export default function LocationSection() {
  const [activeMapTab, setActiveMapTab] = useState<PdfMapTab>('p23');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('전체');
  const [selectedId, setSelectedId] = useState<string>(LANDMARKS[0].id);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const filteredLandmarks = useMemo(() => {
    if (activeCategory === '전체') return LANDMARKS;
    return LANDMARKS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const selectedLandmark =
    LANDMARKS.find((item) => item.id === selectedId) ?? filteredLandmarks[0] ?? LANDMARKS[0];

  const activeMap = PDF_MAP_TABS.find((t) => t.id === activeMapTab) ?? PDF_MAP_TABS[0];

  const handleCategoryChange = (cat: CategoryFilter) => {
    setActiveCategory(cat);
    const nextList = cat === '전체' ? LANDMARKS : LANDMARKS.filter((l) => l.category === cat);
    if (nextList.length > 0 && !nextList.some((l) => l.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleSelectLandmark = (item: LandmarkItem) => {
    setSelectedId(item.id);
  };

  return (
    <section id="location" className="py-20 lg:py-28 bg-[#FFFDF7] border-b border-[#E6D5B0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header + Category Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#996D19] mb-2">02. 광역위치도</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#241B0E] tracking-tight leading-snug mb-3">
              사통팔달 광역 교통망과
              <br />
              디오션시티 도보 생활·학군 입지
            </h2>
            <p className="text-base text-[#5C4B32]">
              교육자료 원판 광역입지·세부입지·학군입지 도면과 주변 핵심 거점을 함께 확인하세요.
            </p>
          </div>

          {/* Interactive Infrastructure Filter Tabs */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F5ECD4] rounded-lg border border-[#E2CFA2] self-start lg:self-auto"
            role="tablist"
            aria-label="인프라 카테고리 필터"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#241B0E] text-[#F7E6B7]'
                      : 'text-[#5C4B32] hover:text-[#241B0E]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Official PDF Location Map Viewer + Infrastructure Directory Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Official PDF Location Map Card */}
          <div className="lg:col-span-7 bg-[#FAF4E4] border border-[#E6D5B0] rounded-lg overflow-hidden flex flex-col">
            {/* Map Sub-Tabs */}
            <div className="px-4 sm:px-5 py-3 bg-[#FFFDF7] border-b border-[#E6D5B0] flex flex-wrap items-center justify-between gap-3">
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F5ECD4] rounded-md border border-[#E2CFA2]"
                role="tablist"
                aria-label="교육자료 입지도 전환"
              >
                {PDF_MAP_TABS.map((tab) => {
                  const isActive = tab.id === activeMapTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveMapTab(tab.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#996D19] text-white'
                          : 'text-[#5C4B32] hover:text-[#241B0E]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <span className="text-xs font-medium text-[#8C6214]">교육자료 원판 도면</span>
            </div>

            {/* Map Image Viewport */}
            <div className="relative flex-1 min-h-[340px] sm:min-h-[430px] bg-white flex items-center justify-center p-2 sm:p-3">
              {!imgErrors[activeMap.id] ? (
                <img
                  key={activeMap.id}
                  src={activeMap.src}
                  alt={activeMap.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgErrors((prev) => ({
                      ...prev,
                      [activeMap.id]: true,
                    }))
                  }
                  className="w-full h-full max-h-[460px] object-contain"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-[#6E5B3D]">
                  <MapIcon className="w-12 h-12 mb-3 text-[#996D19]" />
                  <p className="text-sm font-medium">{activeMap.label}</p>
                </div>
              )}
            </div>

            {/* Map Caption + Selected Landmark Strip */}
            <div className="bg-[#FFFDF7] border-t border-[#E6D5B0] px-5 py-4 space-y-2.5">
              <p className="text-xs font-medium text-[#8C6214]">{activeMap.caption}</p>
              <div className="pt-2.5 border-t border-[#EFE3C4] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#996D19] shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6E5B3D]">
                      <span className="font-semibold text-[#996D19]">
                        {selectedLandmark.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-medium text-[#241B0E]">
                        {selectedLandmark.distance}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#241B0E]">{selectedLandmark.name}</span>
                    </div>
                    <p className="text-xs text-[#5C4B32] mt-0.5">{selectedLandmark.description}</p>
                  </div>
                </div>
                <div className="text-xs text-[#6E5B3D] flex items-center gap-1 shrink-0">
                  <Navigation className="w-3.5 h-3.5 text-[#996D19]" />
                  <span>조촌동 739-70 기준</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Infrastructure List */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#FAF4E4] border border-[#E6D5B0] rounded-lg p-5 sm:p-6">
            <div>
              <div className="flex items-baseline justify-between pb-3 mb-3 border-b border-[#E6D5B0]">
                <h3 className="text-base font-semibold text-[#241B0E]">
                  주변 주요 입지 인프라
                </h3>
                <span className="text-xs text-[#6E5B3D] tabular-nums">
                  {filteredLandmarks.length}개 거점
                </span>
              </div>

              <div className="divide-y divide-[#EBDCBA] max-h-[410px] overflow-y-auto pr-1">
                {filteredLandmarks.map((item) => {
                  const isSelected = selectedLandmark.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectLandmark(item)}
                      className={`w-full text-left py-3.5 px-3 rounded-md transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                        isSelected
                          ? 'bg-[#FFFDF7] border border-[#DFC68F]'
                          : 'hover:bg-[#FFFDF7]/70'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-[#6E5B3D] mb-0.5">
                          <span
                            className="font-semibold"
                            style={{ color: CATEGORY_COLORS[item.category] }}
                          >
                            {item.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{item.distance}</span>
                        </div>
                        <p
                          className={`text-sm font-semibold truncate ${
                            isSelected ? 'text-[#996D19]' : 'text-[#241B0E]'
                          }`}
                        >
                          {item.name}
                        </p>
                        <p className="text-xs text-[#5C4B32] line-clamp-1 mt-0.5">
                          {item.description}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-medium shrink-0 mt-1 whitespace-nowrap ${
                          isSelected ? 'text-[#996D19]' : 'text-[#8E7A56]'
                        }`}
                      >
                        지도보기
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="pt-4 mt-4 border-t border-[#E6D5B0] text-xs text-[#6E5B3D] leading-relaxed">
              ※ 상기 광역입지·세부입지·학군입지 도면은 교육자료 기준 원판 이미지이며, 실제 거리 및
              개발 계획은 인허가 및 현장 상황에 따라 변동될 수 있습니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
