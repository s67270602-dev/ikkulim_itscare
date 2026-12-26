import React from 'react';
import { Link } from 'react-router-dom';
import BookingLink from '../components/BookingLink';

const ServiceArea: React.FC = () => {
  const regions = [
    {
      id: 'ulsan',
      label: '울산 제빙기 청소',
      to: '/ulsan-ice-machine-cleaning',
      desc: '울산 전 지역 업소용 제빙기 분해 점검·세척·살균 위생 관리',
    },
    {
      id: 'busan',
      label: '부산 제빙기 청소',
      to: '/busan-ice-machine-cleaning',
      desc: '부산 카페·업소 제빙기 내부 점검 및 위생 관리',
    },
    {
      id: 'yangsan',
      label: '양산 제빙기 청소',
      to: '/yangsan-ice-machine-cleaning',
      desc: '양산 지역 업소용 제빙기 세척·살균 중심 위생 청소',
    },
    {
      id: 'gimhae',
      label: '김해 제빙기 청소',
      to: '/gimhae-ice-machine-cleaning',
      desc: '김해 지역 제빙기 내부 상태 확인 및 위생 관리',
    },
  ] as const;

  return <div className="guide area-page">
    <section className="area-hero">
      <img src="/media/inside.webp" alt="" />
      <div className="wrap">
        <small>방문 안내</small>
        <h1>서비스 지역</h1>
        <p>울산 전 지역에 방문합니다.<br/>부산·양산·김해·경주는 일정 상담 후 방문합니다.</p>
      </div>
    </section>
    <section className="wrap guide-section">
      <h2>지역별 제빙기 청소 안내</h2>
      <p>지역을 선택해 방문 안내를 확인하거나 견적 상담을 신청하세요.</p>
      <div className="area-grid">
        {regions.map(r => <Link key={r.id} to={r.to} className={r.id === 'ulsan' ? 'area-hq' : undefined}>
          <img loading="lazy" src={'/media/area-'+r.id+'.webp'} alt="" />
          <div>
            <span>{r.id === 'ulsan' ? '울산 본사 · 전 지역 방문' : '일정 상담 후 방문'}</span>
            <h3>{r.label}</h3>
            <p>{r.desc}</p>
            <b>상세 안내 <span aria-hidden="true">→</span></b>
          </div>
        </Link>)}
        <BookingLink service="quote">
          <img loading="lazy" src="/media/brush.webp" alt="" />
          <div>
            <span>일정 상담 후 방문</span>
            <h3>경주 제빙기 청소</h3>
            <p>매장 위치와 희망 일정을 알려주시면 방문 가능 시간을 안내해 드립니다.</p>
            <b>견적 상담 <span aria-hidden="true">↗</span></b>
          </div>
        </BookingLink>
      </div>
      <div className="guide-strip">
        <div><h3>방문 일정을 먼저 확인하고 싶으신가요?</h3><p>매장 위치와 희망 시간대를 알려주세요.</p></div>
        <BookingLink className="guide-primary" service="quote">견적 상담 신청 ↗</BookingLink>
      </div>
    </section>
  </div>
}
export default ServiceArea
