import { useState } from 'react';
import { ArrowRight, Check, Home, Layers } from 'lucide-react';
import { UNIT_TYPES, UnitTypeId } from '../data/projectData';

interface UnitTypesSectionProps {
  selectedType: UnitTypeId;
  onSelectType: (typeId: UnitTypeId) => void;
  onRegisterWithType: (typeId: UnitTypeId) => void;
}

type PlanViewMode = 'expanded' | 'basic';

function ConceptualPlan105SVG({ mode }: { mode: PlanViewMode }) {
  const isExpanded = mode === 'expanded';

  return (
    <svg
      viewBox="0 0 640 420"
      className="w-full h-full block select-none"
      role="img"
      aria-label="105㎡ 4.5Bay 대형 개념 평면도"
    >
      <rect width="640" height="420" fill="#FFFDF7" />
      <g stroke="#F1E6CC" strokeWidth="1">
        <line x1="0" y1="105" x2="640" y2="105" />
        <line x1="0" y1="210" x2="640" y2="210" />
        <line x1="0" y1="315" x2="640" y2="315" />
        <line x1="160" y1="0" x2="160" y2="420" />
        <line x1="320" y1="0" x2="320" y2="420" />
        <line x1="480" y1="0" x2="480" y2="420" />
      </g>

      <g transform="translate(50, 56)">
        <rect x="0" y="0" width="540" height="310" fill="#FFFFFF" stroke="#241B0E" strokeWidth="3" />

        {!isExpanded && (
          <rect
            x="0"
            y="0"
            width="540"
            height="34"
            fill="#F3E6C6"
            stroke="#996D19"
            strokeDasharray="4 3"
          />
        )}

        <rect
          x="0"
          y={isExpanded ? 0 : 34}
          width="140"
          height={isExpanded ? 185 : 151}
          fill="#FFFFFF"
          stroke="#5C4B32"
          strokeWidth="1.5"
        />
        <text x="70" y="102" textAnchor="middle" fill="#241B0E" fontSize="13.5" fontWeight="700">
          안방 (침실 1)
        </text>
        <text x="70" y="122" textAnchor="middle" fill="#6E5B3D" fontSize="10">
          대형 와이드 침실
        </text>

        <rect x="0" y="185" width="75" height="125" fill="#FAF4E4" stroke="#5C4B32" strokeWidth="1.5" />
        <text x="37" y="252" textAnchor="middle" fill="#5C4B32" fontSize="11" fontWeight="600">
          드레스룸
        </text>
        <rect x="75" y="185" width="65" height="70" fill="#F5ECD4" stroke="#5C4B32" strokeWidth="1.5" />
        <text x="107" y="224" textAnchor="middle" fill="#785414" fontSize="10.5" fontWeight="600">
          부부욕실
        </text>
        <rect x="75" y="255" width="65" height="55" fill="#FFFDF7" stroke="#5C4B32" strokeWidth="1.5" />
        <text x="107" y="286" textAnchor="middle" fill="#5C4B32" fontSize="10" fontWeight="500">
          파우더
        </text>

        <rect
          x="140"
          y={isExpanded ? 0 : 34}
          width="165"
          height={isExpanded ? 185 : 151}
          fill="#FFF8E6"
          stroke="#5C4B32"
          strokeWidth="1.5"
        />
        <text x="222" y="102" textAnchor="middle" fill="#241B0E" fontSize="14.5" fontWeight="700">
          광폭 거실
        </text>
        <text x="222" y="122" textAnchor="middle" fill="#996D19" fontSize="11" fontWeight="500">
          {isExpanded ? '확장형 4.5Bay 대형 거실' : '전면 발코니 포함'}
        </text>

        <rect x="140" y="185" width="165" height="125" fill="#FAF4E4" stroke="#5C4B32" strokeWidth="1.5" />
        <rect x="172" y="205" width="100" height="22" fill="#E6D5B0" rx="2" />
        <text x="222" y="254" textAnchor="middle" fill="#241B0E" fontSize="13" fontWeight="600">
          대형 주방 / 다이닝
        </text>

        <rect
          x="305"
          y={isExpanded ? 0 : 34}
          width="115"
          height={isExpanded ? 175 : 141}
          fill="#FFFFFF"
          stroke="#5C4B32"
          strokeWidth="1.5"
        />
        <text x="362" y="100" textAnchor="middle" fill="#241B0E" fontSize="13" fontWeight="600">
          침실 2
        </text>

        <rect
          x="420"
          y={isExpanded ? 0 : 34}
          width="120"
          height={isExpanded ? 175 : 141}
          fill="#FFFFFF"
          stroke="#5C4B32"
          strokeWidth="1.5"
        />
        <text x="480" y="100" textAnchor="middle" fill="#241B0E" fontSize="13" fontWeight="600">
          침실 3
        </text>

        <rect x="305" y="175" width="115" height="135" fill="#FFFDF7" stroke="#5C4B32" strokeWidth="1.5" />
        <text x="362" y="246" textAnchor="middle" fill="#241B0E" fontSize="12" fontWeight="600">
          침실 4 / 서재
        </text>

        <rect x="420" y="175" width="120" height="65" fill="#F5ECD4" stroke="#5C4B32" strokeWidth="1.5" />
        <text x="480" y="211" textAnchor="middle" fill="#785414" fontSize="11.5" fontWeight="600">
          가족 욕실
        </text>

        <rect x="420" y="240" width="120" height="70" fill="#EFE2C2" stroke="#5C4B32" strokeWidth="1.5" />
        <text x="480" y="279" textAnchor="middle" fill="#241B0E" fontSize="11.5" fontWeight="600">
          현관 · 현관창고
        </text>

        <line x1="15" y1="0" x2="125" y2="0" stroke="#B8862D" strokeWidth="5" />
        <line x1="155" y1="0" x2="290" y2="0" stroke="#B8862D" strokeWidth="5" />
        <line x1="318" y1="0" x2="408" y2="0" stroke="#B8862D" strokeWidth="5" />
        <line x1="432" y1="0" x2="528" y2="0" stroke="#B8862D" strokeWidth="5" />
      </g>

      <text x="320" y="34" textAnchor="middle" fill="#996D19" fontSize="11.5" fontWeight="600">
        ▲ 105㎡ (단 3세대 희소 대형) 개념 평면도 · 교육자료 내 개별 평면도 미수록
      </text>
    </svg>
  );
}

export default function UnitTypesSection({
  selectedType,
  onSelectType,
  onRegisterWithType,
}: UnitTypesSectionProps) {
  const [viewMode, setViewMode] = useState<PlanViewMode>('expanded');
  const [planImgError, setPlanImgError] = useState<Record<string, boolean>>({});
  const [keymapImgError, setKeymapImgError] = useState<Record<string, boolean>>({});
  const [livingImgError, setLivingImgError] = useState(false);
  const [kitchenImgError, setKitchenImgError] = useState(false);

  const activeUnit = UNIT_TYPES.find((u) => u.id === selectedType) ?? UNIT_TYPES[0];
  const hasPdfFloorPlan = activeUnit.id !== '105';
  const planImgKey = `${activeUnit.id}_${viewMode}`;
  const planImgSrc = `/assets/pdf/floor_${activeUnit.id}_${viewMode}.png`;
  const keymapImgSrc = `/assets/pdf/floor_${activeUnit.id}_keymap.png`;

  return (
    <section id="unittypes" className="py-20 lg:py-28 bg-[#FFFDF7] border-b border-[#E6D5B0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header + Unit Type Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#996D19] mb-2">04. 세대 타입 안내</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#241B0E] tracking-tight leading-snug mb-3">
              전 세대 중대형 4Bay 맞통풍,
              <br />
              교육자료 원판 평면도 · KEYMAP 안내
            </h2>
            <p className="text-base text-[#5C4B32]">
              84㎡A~E 타입의 발코니 확장형·기본형 원판 평면도와 단지 내 위치(KEYMAP)를 직접 확인하세요.
            </p>
          </div>

          {/* Interactive Unit Type Selector */}
          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F5ECD4] rounded-lg border border-[#E2CFA2] self-start lg:self-auto"
            role="tablist"
            aria-label="세대 타입 선택"
          >
            {UNIT_TYPES.map((unit) => {
              const isActive = unit.id === activeUnit.id;
              return (
                <button
                  key={unit.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectType(unit.id)}
                  className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer ${
                    isActive
                      ? 'bg-[#241B0E] text-[#F7E6B7]'
                      : 'text-[#5C4B32] hover:text-[#241B0E]'
                  }`}
                >
                  {unit.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Floor Plan + Specification & KEYMAP Card Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-14">
          {/* Left: Floor Plan Blueprint Image from PDF */}
          <div className="lg:col-span-7 bg-[#FAF4E4] border border-[#E6D5B0] rounded-lg overflow-hidden flex flex-col">
            <div className="px-5 py-3.5 bg-[#FFFDF7] border-b border-[#E6D5B0] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm">
                <span className="font-semibold text-[#241B0E] tabular-nums">
                  {activeUnit.name}
                </span>
                <span aria-hidden="true" className="text-[#C9B382]">
                  ·
                </span>
                <span className="text-[#5C4B32]">{activeUnit.structure}</span>
              </div>

              <div className="inline-flex items-center gap-1 p-0.5 bg-[#F5ECD4] rounded-md border border-[#E2CFA2]">
                <button
                  type="button"
                  onClick={() => setViewMode('expanded')}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'expanded'
                      ? 'bg-[#996D19] text-white'
                      : 'text-[#5C4B32] hover:text-[#241B0E]'
                  }`}
                >
                  발코니 확장형
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('basic')}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    viewMode === 'basic'
                      ? 'bg-[#996D19] text-white'
                      : 'text-[#5C4B32] hover:text-[#241B0E]'
                  }`}
                >
                  기본형
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-[340px] sm:min-h-[430px] p-4 sm:p-6 bg-white flex items-center justify-center">
              {hasPdfFloorPlan && !planImgError[planImgKey] ? (
                <img
                  key={planImgKey}
                  src={planImgSrc}
                  alt={`군산 경남아너스빌 디오션 ${activeUnit.name} ${
                    viewMode === 'expanded' ? '확장형' : '기본형'
                  } 원판 평면도`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setPlanImgError((prev) => ({
                      ...prev,
                      [planImgKey]: true,
                    }))
                  }
                  className="w-full h-full max-h-[430px] object-contain"
                />
              ) : (
                <ConceptualPlan105SVG mode={viewMode} />
              )}
            </div>

            {/* KEYMAP Card Embedded Below Floor Plan */}
            {hasPdfFloorPlan && (
              <div className="bg-[#FAF4E4] border-t border-[#E6D5B0] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#996D19]">
                    KEYMAP · 단지 내 {activeUnit.name} 배치 위치
                  </p>
                  <p className="text-sm font-medium text-[#241B0E]">{activeUnit.keyMapNote}</p>
                  <p className="text-xs text-[#6E5B3D]">
                    교육자료 원판 기준 각 동·라인 배치 하이라이트
                  </p>
                </div>
                <div className="sm:w-56 h-28 bg-white border border-[#E6D5B0] rounded-md p-1.5 shrink-0 flex items-center justify-center">
                  {!keymapImgError[activeUnit.id] ? (
                    <img
                      key={`km_${activeUnit.id}`}
                      src={keymapImgSrc}
                      alt={`${activeUnit.name} 단지 내 KEYMAP`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setKeymapImgError((prev) => ({
                          ...prev,
                          [activeUnit.id]: true,
                        }))
                      }
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs text-[#6E5B3D]">
                      <Layers className="w-4 h-4 text-[#996D19]" />
                      <span>{activeUnit.keyMapNote}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {!hasPdfFloorPlan && (
              <div className="px-5 py-3 bg-[#FAF4E4] border-t border-[#E6D5B0] text-xs text-[#6E5B3D]">
                ※ 교육자료 내 105㎡(3세대) 개별 평면도는 별도 수록되어 있지 않아 4.5Bay 대형 개념도로
                안내드립니다.
              </div>
            )}
          </div>

          {/* Right: Unit Specs & Highlights */}
          <div className="lg:col-span-5 bg-[#FAF4E4] border border-[#E6D5B0] rounded-lg p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-4 pb-4 mb-5 border-b border-[#E6D5B0]">
                <div>
                  <p className="text-xs font-medium text-[#996D19] mb-1 tabular-nums">
                    {activeUnit.pyeong} · {activeUnit.households}세대 ({activeUnit.ratio}) · 전용률{' '}
                    {activeUnit.exclusiveRate}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#241B0E] tabular-nums">
                    {activeUnit.name}
                    <span className="text-base font-sans font-medium text-[#5C4B32] ml-2">
                      {activeUnit.subtitle}
                    </span>
                  </h3>
                </div>
              </div>

              {/* Area Table */}
              <div className="mb-6">
                <h4 className="text-xs font-semibold text-[#6E5B3D] mb-2">면적 및 세대 제원</h4>
                <dl className="divide-y divide-[#EBDCBA] border border-[#E6D5B0] text-sm bg-[#FFFDF7] px-4 rounded-md">
                  <div className="py-2.5 flex justify-between gap-2">
                    <dt className="text-[#6E5B3D] shrink-0">공간 구성</dt>
                    <dd className="font-medium text-[#241B0E] text-right">{activeUnit.rooms}</dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-2">
                    <dt className="text-[#6E5B3D] shrink-0">전용면적</dt>
                    <dd className="font-semibold text-[#241B0E] tabular-nums">
                      {activeUnit.exclusiveArea}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-2">
                    <dt className="text-[#6E5B3D] shrink-0">주거공용면적</dt>
                    <dd className="font-medium text-[#241B0E] tabular-nums">
                      {activeUnit.commonArea}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-2">
                    <dt className="text-[#6E5B3D] shrink-0">공급면적</dt>
                    <dd className="font-semibold text-[#996D19] tabular-nums">
                      {activeUnit.supplyArea}
                    </dd>
                  </div>
                  <div className="py-2.5 flex justify-between gap-2">
                    <dt className="text-[#6E5B3D] shrink-0">계약면적</dt>
                    <dd className="font-medium text-[#241B0E] tabular-nums">
                      {activeUnit.contractArea}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Design Highlights */}
              <div className="mb-7">
                <h4 className="text-xs font-semibold text-[#6E5B3D] mb-3">평면 설계 특장점</h4>
                <ul className="space-y-2.5">
                  {activeUnit.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#3F311C]">
                      <Check className="w-4 h-4 text-[#996D19] shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onRegisterWithType(activeUnit.id)}
              className="w-full py-3.5 px-5 bg-[#996D19] hover:bg-[#825B12] text-white text-sm font-medium rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>{activeUnit.name} 타입 VIP 관심고객 등록</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interior Atmosphere Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <div className="md:col-span-7 relative min-h-[260px] rounded-lg overflow-hidden border border-[#E6D5B0] bg-[#EFE3C4]">
            {!livingImgError ? (
              <img
                src="/src/assets/images/interior_living_84a_1797222345052.jpg"
                alt="군산 경남아너스빌 디오션 84㎡A 거실 인테리어 예시"
                referrerPolicy="no-referrer"
                onError={() => setLivingImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-[#6E5B3D]">
                <Home className="w-10 h-10 mb-2 text-[#996D19]" />
                <span className="text-sm">4Bay 광폭 거실 인테리어</span>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A140B]/90 via-[#1A140B]/40 to-transparent p-5">
              <p className="text-xs font-medium text-[#F0CE7A] mb-0.5">거실 공간 특화</p>
              <p className="text-sm sm:text-base font-medium text-white">
                4Bay 판상형 맞통풍과 남향 위주 채광이 선사하는 개방감
              </p>
            </div>
          </div>

          <div className="md:col-span-5 relative min-h-[260px] rounded-lg overflow-hidden border border-[#E6D5B0] bg-[#EFE3C4]">
            {!kitchenImgError ? (
              <img
                src="/src/assets/images/interior_kitchen_dining_1797222346135.jpg"
                alt="군산 경남아너스빌 디오션 주방 및 다이닝 인테리어 예시"
                referrerPolicy="no-referrer"
                onError={() => setKitchenImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-[#6E5B3D]">
                <Home className="w-10 h-10 mb-2 text-[#996D19]" />
                <span className="text-sm">아일랜드 대면형 주방</span>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A140B]/90 via-[#1A140B]/40 to-transparent p-5">
              <p className="text-xs font-medium text-[#F0CE7A] mb-0.5">주방·수납 특화</p>
              <p className="text-sm sm:text-base font-medium text-white">
                대형 주방 팬트리 · 드레스룸 · 현관창고 수납 극대화
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
