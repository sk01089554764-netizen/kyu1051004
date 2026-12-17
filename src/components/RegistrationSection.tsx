import { useState, useEffect, FormEvent } from 'react';
import { CheckCircle2, Phone, ChevronDown, ChevronUp, Loader2 } from 'lucide-react';
import { PROJECT_INFO, UNIT_TYPES, UnitTypeId } from '../data/projectData';

interface RegistrationSectionProps {
  preferredType: UnitTypeId | 'ALL';
  onChangePreferredType: (val: UnitTypeId | 'ALL') => void;
}

interface RegistrationReceipt {
  id: string;
  name: string;
  phone: string;
  unitType: string;
  region: string;
  submittedAt: string;
}

const STORAGE_KEY = 'gunsan_jochon_honorsville_vip';
const NETLIFY_FORM_NAME = 'vip-registration';

function formatPhoneNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export default function RegistrationSection({
  preferredType,
  onChangePreferredType,
}: RegistrationSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [region, setRegion] = useState('전북 군산시');
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [receipt, setReceipt] = useState<RegistrationReceipt | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setReceipt(JSON.parse(saved) as RegistrationReceipt);
      }
    } catch {
      // ignore storage access errors
    }
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg(null);

    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('성함을 2자 이상 정확히 입력해 주세요.');
      return;
    }
    if (digits.length < 10 || !digits.startsWith('01')) {
      setErrorMsg('올바른 휴대전화번호(010-0000-0000)를 입력해 주세요.');
      return;
    }
    if (!agreed) {
      setErrorMsg('개인정보 수집 및 이용에 동의해 주세요.');
      return;
    }

    const typeLabel =
      preferredType === 'ALL'
        ? '전체 타입 (상담 후 결정)'
        : `${UNIT_TYPES.find((u) => u.id === preferredType)?.name ?? preferredType} 타입`;

    const submittedAt = new Date().toLocaleString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newReceipt: RegistrationReceipt = {
      id: `VIP-${Math.floor(100000 + Math.random() * 900000)}`,
      name: trimmedName,
      phone: formatPhoneNumber(digits),
      unitType: typeLabel,
      region,
      submittedAt,
    };

    setIsSubmitting(true);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const payload = new URLSearchParams({
        'form-name': NETLIFY_FORM_NAME,
        'bot-field': honeypot,
        receiptId: newReceipt.id,
        name: newReceipt.name,
        phone: newReceipt.phone,
        unitType: newReceipt.unitType,
        region: newReceipt.region,
        message: message.trim() || '없음',
        submittedAt: newReceipt.submittedAt,
      });

      const response = await fetch('/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: payload.toString(),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error('전송 실패');
      }

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newReceipt));
      } catch {
        // ignore storage errors
      }

      setReceipt(newReceipt);
    } catch {
      setErrorMsg(
        `접수 전송 중 오류가 발생했습니다. 잠시 후 다시 시도하시거나 대표번호(${PROJECT_INFO.phone})로 문의해 주세요.`,
      );
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setReceipt(null);
    setName('');
    setPhone('');
    setMessage('');
    setAgreed(false);
    setErrorMsg(null);
  };

  return (
    <section id="register" className="py-20 lg:py-28 bg-[#1A140B] text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: VIP Benefits & Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#F0CE7A] mb-2">05. 관심고객등록</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-snug mb-4">
                VIP 관심고객 등록으로
                <br />
                분양 혜택을 가장 먼저
              </h2>
              <p className="text-base text-[#EAE0C8]/80 leading-relaxed">
                관심고객으로 등록하시면 {PROJECT_INFO.brand}의 잔여 세대 동·호수 현황,
                선착순 입주지원금 혜택 및 방문 예약 상담을 우선 안내받으실 수 있습니다.
              </p>
            </div>

            <div className="border-t border-[#D4A74A]/25 pt-6 space-y-4">
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs font-medium text-[#F0CE7A] mt-1 tabular-nums">
                  01
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">잔여 동·호수 및 분양 조건 안내</h3>
                  <p className="text-xs sm:text-sm text-[#EAE0C8]/70 mt-0.5">
                    희망하시는 타입(84㎡A~E · 105㎡)별 상세 계약 조건과 지원 혜택을 안내해 드립니다.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs font-medium text-[#F0CE7A] mt-1 tabular-nums">
                  02
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">홍보관 우선 방문 예약</h3>
                  <p className="text-xs sm:text-sm text-[#EAE0C8]/70 mt-0.5">
                    대기 시간 없이 전문 상담사와 함께 세대 평면과 단지 배치 모형을 관람하실 수 있습니다.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-xs font-medium text-[#F0CE7A] mt-1 tabular-nums">
                  03
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white">선착순 금융·입주 혜택 상담</h3>
                  <p className="text-xs sm:text-sm text-[#EAE0C8]/70 mt-0.5">
                    입주지원금 선착순 2,000만원 지급 및 잔금유예 6개월 등 맞춤형 1:1 상담을 제공합니다.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#251C0E] border border-[#D4A74A]/30 rounded-lg p-5">
              <p className="text-xs font-medium text-[#F0CE7A] mb-1.5">상담문의 대표번호</p>
              <a
                href={`tel:${PROJECT_INFO.phone}`}
                className="inline-flex items-center gap-2.5 font-serif text-2xl font-semibold text-[#F8E7BA] tabular-nums hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5 text-[#E7BE61]" />
                <span>{PROJECT_INFO.phone}</span>
              </a>
              <p className="text-xs text-[#EAE0C8]/65 mt-2">
                운영시간 10:00 ~ 18:00 (연중무휴) · 입주시기: {PROJECT_INFO.moveInDate}
              </p>
            </div>
          </div>

          {/* Right Column: Registration Form or Receipt */}
          <div className="lg:col-span-7 bg-[#251C0E] border border-[#D4A74A]/30 rounded-lg p-6 sm:p-9">
            {receipt ? (
              <div className="py-4 space-y-6">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-7 h-7 text-[#F0CE7A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-[#F0CE7A] mb-1">등록 완료 안내</p>
                    <h3 className="font-serif text-2xl font-semibold text-white">
                      {receipt.name}님의 VIP 관심고객 등록이 완료되었습니다.
                    </h3>
                    <p className="text-sm text-[#EAE0C8]/75 mt-1.5">
                      담당 상담사가 확인 후 분양 일정 및 맞춤 자료를 순차적으로 안내해 드립니다.
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-[#D4A74A]/20 border-y border-[#D4A74A]/20 text-sm">
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#EAE0C8]/65">접수 번호</dt>
                    <dd className="font-mono font-medium text-[#F0CE7A] tabular-nums">
                      {receipt.id}
                    </dd>
                  </div>
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#EAE0C8]/65">성함</dt>
                    <dd className="font-medium text-white">{receipt.name}</dd>
                  </div>
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#EAE0C8]/65">연락처</dt>
                    <dd className="font-medium text-white tabular-nums">{receipt.phone}</dd>
                  </div>
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#EAE0C8]/65">관심 타입</dt>
                    <dd className="font-medium text-white">{receipt.unitType}</dd>
                  </div>
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#EAE0C8]/65">거주 지역</dt>
                    <dd className="font-medium text-white">{receipt.region}</dd>
                  </div>
                  <div className="py-3.5 flex justify-between gap-4">
                    <dt className="text-[#EAE0C8]/65">접수 일시</dt>
                    <dd className="font-medium text-[#EAE0C8]/85 tabular-nums">
                      {receipt.submittedAt}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 text-sm font-medium text-[#F8E7BA] hover:text-white border border-[#D4A74A]/40 hover:border-[#F0CE7A] rounded-md transition-colors cursor-pointer"
                >
                  다른 정보로 다시 등록하기
                </button>
              </div>
            ) : (
              <form
                name={NETLIFY_FORM_NAME}
                method="POST"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                <input type="hidden" name="form-name" value={NETLIFY_FORM_NAME} />
                <input
                  type="text"
                  name="bot-field"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="pb-4 border-b border-[#D4A74A]/20">
                  <h3 className="text-xl font-semibold text-white">관심고객 등록 신청서</h3>
                  <p className="text-xs text-[#EAE0C8]/65 mt-1">
                    * 표시는 필수 입력 항목입니다.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="vip-name"
                      className="block text-xs font-medium text-[#F5DC93] mb-2"
                    >
                      성함 *
                    </label>
                    <input
                      id="vip-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="예: 홍길동"
                      required
                      className="w-full px-4 py-3 bg-[#1A140B] border border-[#D4A74A]/30 focus:border-[#F0CE7A] rounded-md text-sm text-white placeholder:text-white/35 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="vip-phone"
                      className="block text-xs font-medium text-[#F5DC93] mb-2"
                    >
                      연락처 *
                    </label>
                    <input
                      id="vip-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(formatPhoneNumber(e.target.value))}
                      placeholder="010-0000-0000"
                      required
                      className="w-full px-4 py-3 bg-[#1A140B] border border-[#D4A74A]/30 focus:border-[#F0CE7A] rounded-md text-sm text-white placeholder:text-white/35 tabular-nums outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Preferred Unit Type Selector */}
                <div>
                  <span className="block text-xs font-medium text-[#F5DC93] mb-2">
                    관심 평형 / 타입 *
                  </span>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {UNIT_TYPES.map((unit) => {
                      const isSelected = preferredType === unit.id;
                      return (
                        <button
                          key={unit.id}
                          type="button"
                          onClick={() => onChangePreferredType(unit.id)}
                          className={`py-2.5 px-2 text-xs sm:text-sm font-medium rounded-md border transition-colors tabular-nums cursor-pointer ${
                            isSelected
                              ? 'bg-[#E2B757] border-[#E2B757] text-[#1A140B] font-semibold'
                              : 'bg-[#1A140B] border-[#D4A74A]/25 text-[#EAE0C8]/80 hover:border-[#F0CE7A]/60 hover:text-white'
                          }`}
                        >
                          {unit.name}
                        </button>
                      );
                    })}
                    <button
                      type="button"
                      onClick={() => onChangePreferredType('ALL')}
                      className={`py-2.5 px-2 text-xs sm:text-sm font-medium rounded-md border transition-colors cursor-pointer ${
                        preferredType === 'ALL'
                          ? 'bg-[#E2B757] border-[#E2B757] text-[#1A140B] font-semibold'
                          : 'bg-[#1A140B] border-[#D4A74A]/25 text-[#EAE0C8]/80 hover:border-[#F0CE7A]/60 hover:text-white'
                      }`}
                    >
                      전체
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="vip-region"
                      className="block text-xs font-medium text-[#F5DC93] mb-2"
                    >
                      거주 지역
                    </label>
                    <select
                      id="vip-region"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      className="w-full px-4 py-3 bg-[#1A140B] border border-[#D4A74A]/30 focus:border-[#F0CE7A] rounded-md text-sm text-white outline-none transition-colors"
                    >
                      <option value="전북 군산시">전북 군산시</option>
                      <option value="전북 전주시">전북 전주시</option>
                      <option value="전북 익산시">전북 익산시</option>
                      <option value="충남 서천·보령">충남 서천·보령</option>
                      <option value="수도권 및 기타 지역">수도권 및 기타 지역</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="vip-note"
                      className="block text-xs font-medium text-[#F5DC93] mb-2"
                    >
                      문의사항 (선택)
                    </label>
                    <input
                      id="vip-note"
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="예: 입주지원금 및 잔여 세대 문의"
                      className="w-full px-4 py-3 bg-[#1A140B] border border-[#D4A74A]/30 focus:border-[#F0CE7A] rounded-md text-sm text-white placeholder:text-white/35 outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Privacy Consent */}
                <div className="pt-2 space-y-2.5">
                  <div className="flex items-center justify-between gap-4">
                    <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-[#EAE0C8]/90">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="w-4 h-4 accent-[#E2B757] rounded cursor-pointer"
                      />
                      <span>개인정보 수집 및 이용에 동의합니다 (필수)</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPrivacyPolicy((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-xs text-[#EAE0C8]/70 hover:text-white transition-colors cursor-pointer shrink-0"
                    >
                      <span>약관 보기</span>
                      {showPrivacyPolicy ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {showPrivacyPolicy && (
                    <div className="p-3.5 bg-[#1A140B] border border-[#D4A74A]/20 rounded-md text-xs text-[#EAE0C8]/70 leading-relaxed space-y-1">
                      <p>
                        1. 수집 항목: 성함, 휴대전화번호, 거주지역, 관심 평형 및 상담 문의 내역
                      </p>
                      <p>
                        2. 수집 목적: {PROJECT_INFO.brand} 분양 혜택 안내, 방문 예약 및
                        전담 상담 제공
                      </p>
                      <p>
                        3. 보유 기간: 분양 완료 또는 동의 철회 요청 시까지 보관 후 지체 없이 파기
                      </p>
                    </div>
                  )}
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3 bg-[#7F2D2D]/45 border border-[#E57373]/50 rounded-md text-xs sm:text-sm text-[#FFD2D2]"
                  >
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 bg-gradient-to-r from-[#E8C268] to-[#CFA03F] hover:from-[#F0CE7A] hover:to-[#D8AC4D] disabled:opacity-60 disabled:cursor-not-allowed text-[#1A140B] text-base font-semibold rounded-md transition-colors cursor-pointer inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0CE7A]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>접수 내역 전송 중...</span>
                    </>
                  ) : (
                    <span>VIP 관심고객 등록 완료하기</span>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
