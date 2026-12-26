import React from 'react'
import { Link } from 'react-router-dom'
import BookingLink from '../components/BookingLink'

const methods = [
  ['open', '완전분해 세척'],
  ['water', '고압 세척'],
  ['steam', '스팀 소독'],
  ['finish', '정기관리'],
]

export default function About() {
  return <div className="guide about-page">
    <section className="guide-top">
      <div className="wrap guide-split">
        <div>
          <small>회사 소개</small>
          <h1><span>울산·부산·양산·김해·경주</span> 업소용 제빙기 위생을 책임지는 <em>Clean Partner</em></h1>
          <p>이끌림잇츠케어는 ‘내 가족이 먹는 얼음’이라는 기준으로 시작한 업소용 제빙기 위생 청소 전문업체입니다.</p>
          <p>단순히 기계를 닦는 작업이 아니라, 제빙기 내부 상태를 기준으로 점검과 세척 중심의 위생 관리 서비스를 제공합니다.</p>
        </div>
        <img className="guide-image" src="/media/hygiene-field.webp" alt="이끌림잇츠케어 기사가 업소용 제빙기를 점검하는 모습" />
      </div>
    </section>
    <section className="wrap guide-section">
      <small>이끌림잇츠케어의 작업 현장</small>
      <h2>제빙기 내부 점검부터 정기관리까지</h2>
      <p>울산·부산·양산·김해·경주 지역의 카페, 맥주전문점, 기업체, 학교, 관공서 등 얼음을 사용하는 다양한 업소 환경에 맞춰 안전하고 신뢰할 수 있는 제빙기 위생 관리 기준을 안내합니다.</p>
      <div className="method-grid">
        {methods.map(([image,label]) => <figure key={image}>
          <img loading="lazy" alt={'제빙기 '+label+' 현장'} src={'/media/'+image+'.webp'} />
          <figcaption>{label}</figcaption>
        </figure>)}
      </div>
      <dl className="about-stats">
        <div><dt>누적 방문 매장</dt><dd>500여 개</dd></div>
        <div><dt>고객 만족도 기준</dt><dd>99%</dd></div>
        <div><dt>서비스 지역</dt><dd>울산·부산·양산·김해·경주</dd></div>
        <div><dt>사전 예약제</dt><dd>지역별 일정 대응</dd></div>
      </dl>
    </section>
    <section className="mist">
      <div className="wrap guide-section guide-split">
        <div>
          <h2>업소용 제빙기 청소 출장 가능 지역</h2>
          <p>이끌림잇츠케어는 울산광역시 전 지역에 방문하며 부산광역시, 양산시, 김해시, 경주시는 일정 상담 후 방문합니다.</p>
          <p>지역별 매장 환경과 제빙기 사용량, 기종 특성을 고려하여 현장 기준에 맞는 점검과 세척 중심의 위생 관리를 진행합니다.</p>
          <Link className="guide-more" to="/service-area">지역별 방문 안내 →</Link>
        </div>
        <dl className="region-list">
          <div><dt>울산</dt><dd>본사 · 울산광역시 전 지역 방문</dd></div>
          <div><dt>부산</dt><dd>해운대구 / 수영구 / 남구 / 부산진구 / 동래구 / 연제구 / 금정구 / 북구 / 사상구 / 기장군 포함 방문 상담</dd></div>
          <div><dt>양산</dt><dd>양산시 방문 상담 (물금, 웅상 포함)</dd></div>
          <div><dt>김해</dt><dd>김해시 방문 상담</dd></div>
          <div><dt>경주</dt><dd>경주시 방문 상담</dd></div>
        </dl>
      </div>
    </section>
    <section className="wrap guide-section">
      <div className="company-mark"><img loading="lazy" src="/media/company-logo.webp" alt="" /><h2>이끌림잇츠케어</h2></div>
      <p>이끌림잇츠케어는 업소용 제빙기 위생 청소를 중심으로 제빙기 내부 상태 점검과 세척 기준에 맞춘 위생 관리 서비스를 제공합니다. 울산·부산·양산·김해·경주 지역 업소 환경에 맞는 안전하고 신뢰할 수 있는 제빙기 위생 관리 기준을 통해 매장의 위생 신뢰를 함께 만들어갑니다.</p>
      <div className="guide-strip">
        <div><h3><a href="tel:15777672">대표 상담 1577-7672</a></h3><p>매일 09:00~22:00 · 영업 종료 후 야간 작업 가능</p></div>
        <div className="guide-actions"><Link to="/services">청소 가격표</Link><BookingLink service="quote">견적 상담 ↗</BookingLink><BookingLink>예약 신청 ↗</BookingLink></div>
      </div>
    </section>
  </div>
}
