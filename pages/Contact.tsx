import React from 'react'
import { Link } from 'react-router-dom'
import BookingLink from '../components/BookingLink'

export default function Contact() {
  return <div className="guide quote-page">
    <section className="guide-top">
      <div className="wrap guide-split">
        <div>
          <small>견적 문의</small>
          <h1>업소용 제빙기 청소<br/> 간편 견적 &amp; 예약 문의</h1>
          <p>울산 전 지역 방문 · 부산·양산·김해·경주는 일정 상담 후 방문</p>
          <BookingLink className="guide-primary" service="quote">간편 견적 상담 신청 <span aria-hidden="true">↗</span></BookingLink>
          <p className="guide-note">상담 내용을 남겨 주시면 담당자가 확인 후 연락드립니다.</p>
        </div>
        <img className="guide-image" src="/media/cover.webp" alt="대형 제빙기의 내부를 점검하는 이끌림잇츠케어 기사" />
      </div>
    </section>
    <section className="wrap guide-section">
      <h2>업소용 제빙기 청소 무료 상담 안내</h2>
      <p>매장 정보와 제빙기 종류를 남겨주시면 전문 상담원이 작업 범위와 절차를 안내드립니다. 업소용 제빙기 청소 전문가가 직접 방문하여 제빙기 내부 상태를 기준으로 상담 및 점검을 진행합니다.</p>
      <div className="guide-options">
        <Link to="/services"><i aria-hidden="true" className="fas fa-won-sign"/><strong>청소 가격 확인</strong><span>용량별 요금과 세척 과정</span></Link>
        <BookingLink><i aria-hidden="true" className="far fa-calendar-check"/><strong>제빙기 예약 신청</strong><span>원하는 방문 날짜와 시간 선택</span></BookingLink>
        <BookingLink service="regular"><i aria-hidden="true" className="fas fa-rotate"/><strong>정기관리 상담</strong><span>1~3개월 간격으로 방문 상담</span></BookingLink>
      </div>
      <div className="guide-strip">
        <div><h3>전화 상담</h3><p>매일 09:00~22:00 · 영업 종료 후 야간 작업 가능</p></div>
        <div className="guide-actions"><a href="tel:15777672">대표 1577-7672</a><a href="tel:01077118950">빠른 상담 010-7711-8950</a></div>
      </div>
      <p className="guide-note">카카오톡 견적 상담과 네이버 톡톡은 화면 오른쪽의 채팅 버튼을 이용해 주세요.</p>
    </section>
  </div>
}
