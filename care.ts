export const booking = 'https://itscare-clean.vercel.app/booking/ice'
export const regular = 'https://itscare-clean.vercel.app/booking/regular'
export const pricePlans = [
  {
    name: '소형 제빙기',
    detail: '50kg 이하 업소용 제빙기',
    price: '100,000원',
    icon: 'fa-cubes-stacked',
  },
  {
    name: '호시자키·라셀르',
    detail: '50kg 이하 호시자키·라셀르 제빙기',
    price: '120,000원',
    icon: 'fa-snowflake',
  },
  {
    name: '중형 제빙기',
    detail: '50~200kg 업소용 제빙기',
    price: '160,000원',
    icon: 'fa-building',
  },
  {
    name: '대형 제빙기',
    detail: '200kg 이상 업소용 제빙기',
    price: '180,000원',
    icon: 'fa-industry',
  },
];

export const processSteps = [
  { number: '01', title: '기기 점검', detail: '작업 전 전원, 급수 및 정상 제빙 작동 상태를 점검합니다.', icon: 'fa-magnifying-glass' },
  { number: '02', title: '기기 분해', detail: '상판, 전면 패널, 얼음 저장고, 급수 노즐 등을 완전 분해합니다.', icon: 'fa-screwdriver-wrench' },
  { number: '03', title: '친환경 세제 도포', detail: '식품용 안전 친환경 전용 세제를 도포해 찌든 오염을 불립니다.', icon: 'fa-spray-can-sparkles' },
  { number: '04', title: '디테일링 세척', detail: '분해 부품과 미세 틈새의 물때·곰팡이를 수작업으로 정밀 세척합니다.', icon: 'fa-hand-sparkles' },
  { number: '05', title: '고압 세척', detail: '강력 수압으로 배관 내벽 석회 스케일과 침전물을 분쇄·제거합니다.', icon: 'fa-droplet' },
  { number: '06', title: '스팀 소독', detail: '세척을 마친 뒤 기종에 맞춰 고온 스팀으로 소독합니다.', icon: 'fa-temperature-arrow-up' },
  { number: '07', title: '기기 조립', detail: '살균 세척이 완료된 모든 부품을 오차 없이 정밀 재조립합니다.', icon: 'fa-screwdriver-wrench' },
  { number: '08', title: 'UV 살균 소독', detail: '저장고 내부 UV-C 살균 소독으로 2차 잔존 오염을 관리합니다.', icon: 'fa-sun' },
  { number: '09', title: '탈빙 체크·정상 작동 확인', detail: '정수·급수 시스템과 맑고 투명한 얼음 토출 상태를 최종 검수합니다.', icon: 'fa-circle-check' },
];
