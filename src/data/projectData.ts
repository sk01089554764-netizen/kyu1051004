export type UnitTypeId = '84A' | '84B' | '84C' | '84D' | '84E' | '105';

export interface OverviewRow {
  label: string;
  value: string;
}

export interface LandmarkItem {
  id: string;
  name: string;
  category: '교통' | '교육' | '생활' | '자연·행정';
  distance: string;
  description: string;
  x: number; // SVG 0..800
  y: number; // SVG 0..500
}

export interface BuildingInfo {
  id: string;
  name: string;
  floors: number;
  startFloor: number;
  orientation: string;
  lines: {
    line: number;
    unitType: UnitTypeId;
    orientation: string;
  }[];
  floorOverrides?: Record<number, Record<number, UnitTypeId>>;
  svgPos: {
    x: number;
    y: number;
    width: number;
    height: number;
    rotate: number;
  };
  highlight: string;
}

export interface UnitTypeSpec {
  id: UnitTypeId;
  name: string;
  subtitle: string;
  households: number;
  ratio: string;
  structure: string;
  rooms: string;
  exclusiveArea: string;
  commonArea: string;
  supplyArea: string;
  contractArea: string;
  exclusiveRate: string;
  pyeong: string;
  keyMapNote: string;
  features: string[];
  accentColor: string;
  badgeBg: string;
}

export const PROJECT_INFO = {
  brand: '군산 경남아너스빌 디오션',
  subBrand: 'GYEONGNAM HONORS VILLE · THE OCEAN',
  location: '전북특별자치도 군산시 조촌동 739-70 일원',
  phone: '1533-6993',
  developer: 'SM경남기업㈜ (시행 · 시공)',
  moveInDate: '2026년 05월 예정',
  summaryMetrics: [
    { label: '총 세대수 · 규모', value: '873세대', note: '지하 5층 ~ 지상 29층 · 11개동' },
    { label: '타입 구성', value: '84㎡A~E · 105㎡', note: '전 세대 선호 중대형 6개 타입' },
    { label: '주차 계획', value: '1,244대 (1.4대)', note: '세대당 1.4대 넉넉한 주차공간' },
    { label: '입주 · 시공사', value: '2026년 05월', note: 'SM경남기업㈜ 시행 · 시공' },
  ],
};

export const OVERVIEW_ROWS: OverviewRow[] = [
  { label: '단지명', value: '군산 경남아너스빌 디오션' },
  { label: '사업지 위치', value: '전북특별자치도 군산시 조촌동 739-70 일원' },
  { label: '건축규모', value: '지하 5층, 지상 13~29층 · 11개동 (101동~111동) · 공동주택 873세대' },
  { label: '대지면적', value: '40,397.30㎡ (12,220.18평)' },
  { label: '건폐율 / 용적률', value: '30.13% / 249.57%' },
  { label: '타입 구성', value: '전용 84㎡A(625) · B(70) · C(41) · D(56) · E(78) · 105㎡(3)' },
  { label: '주차대수', value: '총 1,244대 (세대당 1.4대)' },
  { label: '입주시기', value: '2026년 05월 예정' },
  { label: '시행 · 시공', value: 'SM경남기업㈜ (SM그룹 건설부문)' },
];

export const BRAND_CREDENTIALS = [
  {
    index: '01',
    title: '70년 건설명가 SM경남기업 시행·시공',
    description:
      '대한민국 해외건설면허 1호 및 주택건설사업자 등록 1호의 건설 명가 경남기업과 재계서열 30위(61개 계열사) SM그룹이 책임 시공하는 신뢰의 브랜드입니다.',
  },
  {
    index: '02',
    title: '가로형 단지 배치와 탁 트인 개방감',
    description:
      '101동~111동 가로형 배치로 남향 위주 일조권과 토성산 그린뷰·도심 시티뷰를 확보했으며, 단지 전방 1km 이내 10층 이상 고층 건물이 없어 탁 트인 조망을 자랑합니다.',
  },
  {
    index: '03',
    title: '디오션시티 더블 생활권과 압도적 가치',
    description:
      '롯데몰 350m 도보 7분, 경포초·제일중·제일고 도보 통학권, 군산전북대병원(2027년 10월 예정) 등 완성형 인프라를 3.3㎡당 평균 약 1,120.5만원대 경쟁력으로 누립니다.',
  },
];

export const COMMUNITY_FACILITIES = [
  { no: '01', name: '디오션 클럽하우스', detail: '게스트하우스 등 입주민 전용 커뮤니티 라운지' },
  { no: '02', name: '웰니스클럽', detail: '피트니스 센터 · 실내 골프연습장' },
  { no: '03', name: '키즈클럽', detail: '단지 내 국공립·전용 어린이집 보육공간' },
  { no: '04', name: '작은도서관 · 시니어클럽', detail: '세대 공존형 학습·독서 및 여가 공간' },
  { no: '05', name: '패밀리클럽', detail: '맘스카페 및 입주민 소통 라운지' },
  { no: '06', name: '단지 내 테마파크', detail: '중앙광장 · 어린이놀이터 3곳 · 유아놀이터 · 운동시설 2곳' },
];

export const LANDMARKS: LandmarkItem[] = [
  {
    id: 'lot-mart',
    name: '롯데몰 군산점',
    category: '생활',
    distance: '약 350m · 도보 7분',
    description: '쇼핑·영화관·외식 시설을 도보 7분 거리에서 누리는 조촌동 대표 복합쇼핑몰',
    x: 345,
    y: 175,
  },
  {
    id: 'diocean-core',
    name: '디오션시티 핵심상권',
    category: '생활',
    distance: '약 800m · 도보권',
    description: '학원가·병의원·카페거리 등 디오션시티 완성형 생활 인프라 밀집',
    x: 425,
    y: 120,
  },
  {
    id: 'emart',
    name: '이마트 군산점',
    category: '생활',
    distance: '차량 약 5분',
    description: '대형마트와 구암·경암동 상권을 편리하게 이용하는 생활 편의',
    x: 185,
    y: 155,
  },
  {
    id: 'donggunsan-hosp',
    name: '동군산병원',
    category: '생활',
    distance: '차량 약 4분',
    description: '응급의료센터를 갖춘 지역 거점 종합병원 인접',
    x: 240,
    y: 235,
  },
  {
    id: 'jbnu-hospital',
    name: '군산전북대학교병원(예정)',
    category: '생활',
    distance: '1.8km · 차량 10분 이내',
    description: '2027년 10월 개원 예정인 상급 종합병원급 의료 인프라 직주근접 수혜',
    x: 270,
    y: 410,
  },
  {
    id: 'gyeongpo-elem',
    name: '군산경포초등학교 (배정)',
    category: '교육',
    distance: '645~830m · 도보 10분',
    description: '실제 배정 초등학교(조촌동 461), 도보 약 10분 · 차량 3분 안심 통학권',
    x: 295,
    y: 295,
  },
  {
    id: 'jeil-mid-high',
    name: '군산제일중 · 군산제일고',
    category: '교육',
    distance: '약 690m · 도보 13~15분',
    description: '군산 명문 중·고교(도보 13~15분 · 차량 3분) 및 들꽃·금강도서관 인접',
    x: 435,
    y: 350,
  },
  {
    id: 'jochon-admin',
    name: '조촌동 행정복지센터(예정)',
    category: '자연·행정',
    distance: '단지 바로 옆 인접',
    description: '단지 동측 인접 부지에 신축 예정으로 행정 서비스 도보 이용 가능',
    x: 505,
    y: 255,
  },
  {
    id: 'city-hall',
    name: '군산시청 · 법원 · 검찰청',
    category: '자연·행정',
    distance: '차량 10분 이내',
    description: '군산시청, 전주지법 군산지원, 검찰청, 월명종합경기장 등 행정·문화벨트',
    x: 155,
    y: 375,
  },
  {
    id: 'toseong-mt',
    name: '토성산(74.7m) · 매미산(51m)',
    category: '자연·행정',
    distance: '단지 남동측 그린뷰',
    description: '전방 1km 이내 10층 이상 건물 無 — 막힘없는 영구 그린뷰 및 산책로',
    x: 555,
    y: 345,
  },
  {
    id: 'gunsan-ic',
    name: '서해안고속도로 군산IC',
    category: '교통',
    distance: '광역 고속도로 직결',
    description: '새만금-전주고속도로(25.12 개통예정) 및 서해안고속도로 광역 쾌속망',
    x: 695,
    y: 215,
  },
  {
    id: 'gunsan-station',
    name: '군산역 · KTX/SRT 익산역',
    category: '교통',
    distance: '전주 40분 · 익산 30분',
    description: '장항선 군산역 및 익산역(30분), 서천(20분), 전주(40분) 광역 생활권',
    x: 615,
    y: 115,
  },
  {
    id: 'saemangeum-ind',
    name: '새만금 · 군산 국가산단',
    category: '교통',
    distance: '8개 산단 직주근접',
    description: '2차전지 특화단지 포함 8개 산단 1,161업체, 약 2만여 명 배후 직주수요',
    x: 110,
    y: 270,
  },
];

export const BUILDINGS: BuildingInfo[] = [
  {
    id: '101',
    name: '101동',
    floors: 25,
    startFloor: 2,
    orientation: '남동향',
    highlight: '근린생활시설1 인접 및 35m 도로 개방감 · 84㎡A·C·E 구성',
    lines: [
      { line: 1, unitType: '84C', orientation: '남동향' },
      { line: 2, unitType: '84A', orientation: '남동향' },
      { line: 3, unitType: '84A', orientation: '남동향' },
      { line: 4, unitType: '84E', orientation: '남향' },
    ],
    svgPos: { x: 85, y: 275, width: 112, height: 32, rotate: -22 },
  },
  {
    id: '102',
    name: '102동',
    floors: 29,
    startFloor: 2,
    orientation: '남동향',
    highlight: '서측 개방감과 단지 내 중앙광장 조망을 겸비한 29층 주동',
    lines: [
      { line: 1, unitType: '84B', orientation: '남동향' },
      { line: 2, unitType: '84A', orientation: '남동향' },
      { line: 3, unitType: '84A', orientation: '남동향' },
    ],
    svgPos: { x: 185, y: 185, width: 102, height: 32, rotate: -18 },
  },
  {
    id: '103',
    name: '103동',
    floors: 29,
    startFloor: 2,
    orientation: '남동향',
    highlight: '주출입구 인접 29층 랜드마크 동 · 최상층 희소 105㎡ 펜트 특화',
    lines: [
      { line: 1, unitType: '84B', orientation: '남동향' },
      { line: 2, unitType: '84A', orientation: '남동향' },
      { line: 3, unitType: '84A', orientation: '남동향' },
    ],
    floorOverrides: {
      29: { 2: '105' },
      28: { 2: '105' },
      27: { 2: '105' },
    },
    svgPos: { x: 320, y: 120, width: 105, height: 32, rotate: -10 },
  },
  {
    id: '104',
    name: '104동',
    floors: 28,
    startFloor: 2,
    orientation: '남향 / 남동향',
    highlight: '북동측 부출입구·근린생활시설2 인접 생활 편의 동',
    lines: [
      { line: 1, unitType: '84A', orientation: '남동향' },
      { line: 2, unitType: '84A', orientation: '남향' },
      { line: 3, unitType: '84A', orientation: '남향' },
    ],
    svgPos: { x: 465, y: 90, width: 102, height: 32, rotate: -6 },
  },
  {
    id: '105',
    name: '105동',
    floors: 29,
    startFloor: 2,
    orientation: '남동향',
    highlight: '동측 완충녹지 및 행정복지센터(예정) 조망 · 84㎡D 특화 라인',
    lines: [
      { line: 1, unitType: '84D', orientation: '남동향' },
      { line: 2, unitType: '84A', orientation: '남동향' },
      { line: 3, unitType: '84A', orientation: '남동향' },
    ],
    svgPos: { x: 590, y: 128, width: 102, height: 32, rotate: 14 },
  },
  {
    id: '106',
    name: '106동',
    floors: 26,
    startFloor: 2,
    orientation: '남동향',
    highlight: '키즈클럽·어린이놀이터와 인접한 가족 친화 단지 중심부',
    lines: [
      { line: 1, unitType: '84A', orientation: '남동향' },
      { line: 2, unitType: '84A', orientation: '남동향' },
      { line: 3, unitType: '84E', orientation: '남동향' },
    ],
    svgPos: { x: 205, y: 315, width: 100, height: 30, rotate: -16 },
  },
  {
    id: '107',
    name: '107동',
    floors: 27,
    startFloor: 2,
    orientation: '남향 / 남동향',
    highlight: '중앙광장·작은도서관 정면 조망 · 84㎡A·B·E 인기 타입 결합',
    lines: [
      { line: 1, unitType: '84E', orientation: '남동향' },
      { line: 2, unitType: '84A', orientation: '남향' },
      { line: 3, unitType: '84B', orientation: '남향' },
    ],
    svgPos: { x: 335, y: 255, width: 104, height: 32, rotate: -10 },
  },
  {
    id: '108',
    name: '108동',
    floors: 25,
    startFloor: 2,
    orientation: '남동향',
    highlight: '웰니스클럽(피트니스·골프연습장) 및 중앙광장 인접 동',
    lines: [
      { line: 1, unitType: '84B', orientation: '남동향' },
      { line: 2, unitType: '84A', orientation: '남동향' },
      { line: 3, unitType: '84A', orientation: '남동향' },
    ],
    svgPos: { x: 468, y: 222, width: 100, height: 30, rotate: -6 },
  },
  {
    id: '109',
    name: '109동',
    floors: 23,
    startFloor: 2,
    orientation: '남동향',
    highlight: '남측 부출입구·토성산 그린뷰 영구 조망 · 84㎡D 포함',
    lines: [
      { line: 1, unitType: '84D', orientation: '남동향' },
      { line: 2, unitType: '84A', orientation: '남동향' },
      { line: 3, unitType: '84A', orientation: '남동향' },
    ],
    svgPos: { x: 585, y: 270, width: 98, height: 30, rotate: 8 },
  },
  {
    id: '110',
    name: '110동',
    floors: 18,
    startFloor: 2,
    orientation: '남동향',
    highlight: '디오션 클럽하우스·패밀리클럽 직결 및 토성산 전면 조망',
    lines: [
      { line: 1, unitType: '84A', orientation: '남동향' },
      { line: 2, unitType: '84A', orientation: '남동향' },
      { line: 3, unitType: '84A', orientation: '남동향' },
    ],
    svgPos: { x: 350, y: 365, width: 102, height: 30, rotate: -8 },
  },
  {
    id: '111',
    name: '111동',
    floors: 13,
    startFloor: 2,
    orientation: '남동향',
    highlight: '쾌적한 중층 배치 · 1km 내 고층 건물 없는 탁 트인 전면 뷰',
    lines: [
      { line: 1, unitType: '84A', orientation: '남동향' },
      { line: 2, unitType: '84A', orientation: '남동향' },
      { line: 3, unitType: '84C', orientation: '남동향' },
    ],
    svgPos: { x: 500, y: 355, width: 98, height: 30, rotate: 4 },
  },
];

export const UNIT_TYPES: UnitTypeSpec[] = [
  {
    id: '84A',
    name: '84㎡A',
    subtitle: '대표 4Bay 판상형 맞통풍',
    households: 625,
    ratio: '71.6%',
    structure: '4Bay 판상형 맞통풍',
    rooms: '침실 3 · 거실 · 주방 · 욕실 2 · 팬트리',
    exclusiveArea: '84.9393㎡ (25.69평)',
    commonArea: '28.3519㎡ (8.58평)',
    supplyArea: '113.2912㎡ (34.27평)',
    contractArea: '173.1351㎡ (52.37평)',
    exclusiveRate: '75.0%',
    pyeong: '구 34평형',
    keyMapNote: '단지 전 동(101동~111동) 주력 배치',
    features: [
      '전체 873세대 중 71.6%(625세대)를 차지하는 가장 선호도 높은 정통 4Bay 맞통풍 구조',
      '대형 주방 팬트리 + 현관창고 + 부부침실 드레스룸으로 극대화된 수납 시스템',
      '우측 안방·가족/부부욕실, 좌측 침실2·3 분리 배치 및 실외기실(하향식피난구) 완비',
    ],
    accentColor: '#996D19',
    badgeBg: 'bg-[#996D19]/15 text-[#6D4C0E] border-[#996D19]/35',
  },
  {
    id: '84B',
    name: '84㎡B',
    subtitle: '좌우 반전 4Bay 판상형',
    households: 70,
    ratio: '8.0%',
    structure: '4Bay 판상형 맞통풍',
    rooms: '침실 3 · 거실 · 주방 · 욕실 2 · 팬트리',
    exclusiveArea: '84.9508㎡ (25.70평)',
    commonArea: '28.5421㎡ (8.63평)',
    supplyArea: '113.4929㎡ (34.33평)',
    contractArea: '173.3449㎡ (52.43평)',
    exclusiveRate: '74.9%',
    pyeong: '구 34평형',
    keyMapNote: '102동 · 103동 · 107동 · 108동 일부 라인',
    features: [
      '좌측 현관·침실3·침실2, 우측 안방·드레스룸·부부욕실 배치로 동 선택에 맞춘 채광 최적화',
      '거실-주방 일자형 맞통풍 설계와 아일랜드형 주방 동선 구현',
      '전용률 74.9%의 실속 공간 설계와 넉넉한 발코니1·2 확장 면적',
    ],
    accentColor: '#B8862D',
    badgeBg: 'bg-[#B8862D]/15 text-[#785414] border-[#B8862D]/35',
  },
  {
    id: '84C',
    name: '84㎡C',
    subtitle: '단부 특화 4Bay · 최고 전용률',
    households: 41,
    ratio: '4.7%',
    structure: '4Bay 판상형 + 대피공간',
    rooms: '침실 3 · 거실 · 주방 · 욕실 2 · 대피공간',
    exclusiveArea: '84.9547㎡ (25.70평)',
    commonArea: '27.9069㎡ (8.44평)',
    supplyArea: '112.8616㎡ (34.14평)',
    contractArea: '172.7164㎡ (52.24평)',
    exclusiveRate: '75.3%',
    pyeong: '구 34평형',
    keyMapNote: '101동 · 111동 단부 라인',
    features: [
      '전 타입 중 가장 높은 전용률 75.3%로 실사용 공간 효율을 극대화한 단부 세대',
      '4Bay 맞통풍 판상형 구조에 별도 대피공간(하향식피난구) 설계 적용',
      '주방 다용도실과 팬트리, 대형 드레스룸이 조화를 이루는 쾌적한 평면',
    ],
    accentColor: '#7C5A24',
    badgeBg: 'bg-[#7C5A24]/12 text-[#573E16] border-[#7C5A24]/30',
  },
  {
    id: '84D',
    name: '84㎡D',
    subtitle: '광폭 드레스룸 · 특화 수납형',
    households: 56,
    ratio: '6.4%',
    structure: '4Bay 판상형 맞통풍',
    rooms: '침실 3 · 거실 · 주방 · 욕실 2 · 특화발코니',
    exclusiveArea: '84.9758㎡ (25.71평)',
    commonArea: '30.1568㎡ (9.12평)',
    supplyArea: '115.1326㎡ (34.83평)',
    contractArea: '175.0022㎡ (52.93평)',
    exclusiveRate: '73.8%',
    pyeong: '구 34평형',
    keyMapNote: '105동 · 109동 일부 라인',
    features: [
      '84㎡ 타입 중 가장 넓은 공급면적(115.1326㎡)을 갖춘 여유로운 공간감',
      '깊이감 있는 부부침실 드레스룸 및 넓은 발코니2 공간으로 수납·활용성 강화',
      '4Bay 판상형 채광과 프라이버시를 고려한 현관·침실 동선 분리',
    ],
    accentColor: '#8C4D26',
    badgeBg: 'bg-[#8C4D26]/12 text-[#633316] border-[#8C4D26]/30',
  },
  {
    id: '84E',
    name: '84㎡E',
    subtitle: '밸런스형 4Bay 맞통풍',
    households: 78,
    ratio: '8.9%',
    structure: '4Bay 판상형 맞통풍',
    rooms: '침실 3 · 거실 · 주방 · 욕실 2 · 팬트리',
    exclusiveArea: '84.9182㎡ (25.69평)',
    commonArea: '28.3409㎡ (8.57평)',
    supplyArea: '113.2591㎡ (34.26평)',
    contractArea: '173.0882㎡ (52.35평)',
    exclusiveRate: '75.0%',
    pyeong: '구 34평형',
    keyMapNote: '101동 · 106동 · 107동 일부 라인',
    features: [
      '전용률 75.0%의 반듯한 4Bay 판상형 맞통풍 구조로 균형 잡힌 실거주 평면',
      '현관창고와 주방 팬트리, ㄷ자형 효율적 주방 동선으로 주부 선호도 우수',
      '단지 중심 및 남동향 배치로 일조권과 중앙광장 개방감 확보',
    ],
    accentColor: '#695232',
    badgeBg: 'bg-[#695232]/12 text-[#4D3B22] border-[#695232]/30',
  },
  {
    id: '105',
    name: '105㎡',
    subtitle: '단 3세대 희소 대형 플래그십',
    households: 3,
    ratio: '0.3%',
    structure: '4.5Bay 대형 판상형',
    rooms: '침실 4 · 대형 거실 · 주방 · 욕실 2 · 드레스룸',
    exclusiveArea: '105.7503㎡ (31.99평)',
    commonArea: '39.3813㎡ (11.91평)',
    supplyArea: '145.1316㎡ (43.90평)',
    contractArea: '모집공고 기준 별도 안내',
    exclusiveRate: '72.9%',
    pyeong: '구 44평형',
    keyMapNote: '단지 내 3세대 희소 프리미엄 세대',
    features: [
      '총 873세대 중 단 3세대만 공급되는 조촌·디오션시티 희소 중대형 프리미엄 평면',
      '전용 105.75㎡(공급 43.90평)의 광폭 거실과 와이드 다이닝·침실 4개 구성',
      '최상층부 파노라마 토성산·도심 조망과 대형 워크인 드레스룸 특화 설계',
    ],
    accentColor: '#4A3615',
    badgeBg: 'bg-[#4A3615]/12 text-[#33240C] border-[#4A3615]/30',
  },
];
