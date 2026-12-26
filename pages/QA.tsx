import React, { useState } from 'react';

import BookingLink from '../components/BookingLink';

const QA: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0); // 첫 번째 항목 열어두기

  const faqs = [
    {
      category: '관리 주기',
      question: "제빙기 청소 주기는 어떻게 되나요?",
      answer: "업소용 제빙기는 일반적으로 2~3개월 주기의 내부 점검과 위생 관리가 권장됩니다. 카페나 맥주전문점처럼 얼음 사용량이 많은 매장은 사용 환경에 따라 1~2개월 주기로 관리하는 경우도 있습니다. 중요한 기준은 ‘겉면 청소’가 아니라 ‘제빙기 내부 상태’입니다."
    },
    {
      category: '위생 문제',
      question: "얼음에서 냄새가 나거나 검은 이물질이 보이는 이유는 무엇인가요?",
      answer: "제빙기 내부에 물때나 스케일이 누적되면 얼음에서 냄새가 나거나 미세한 이물감이 느껴질 수 있습니다. 외관은 깨끗해 보여도 내부 관리가 부족하면 이런 증상이 나타날 수 있어, 내부 점검과 위생 관리가 필요합니다."
    },
    {
      category: '작업 관련',
      question: "영업 중에도 제빙기 청소가 가능한가요?",
      answer: "작업 장비 소음과 세척 과정 특성상, 대부분의 업소에서는 영업 종료 후 또는 휴무 시간에 작업을 진행합니다. 매장 상황에 따라 일정 조율이 가능하며, 상담 시 안내드립니다."
    },
    {
      category: '소요 시간',
      question: "작업 시간은 얼마나 걸리나요?",
      answer: "제빙기 기종과 용량, 내부 오염 상태에 따라 다르지만 보통 1~2시간 정도 소요됩니다. 대형 업소용 제빙기의 경우 작업 시간이 더 소요될 수 있습니다."
    },
    {
      category: '취급 기종',
      question: "어떤 브랜드의 업소용 제빙기 청소가 가능한가요?",
      answer: "국내외 업소용 제빙기 대부분의 브랜드에 대한 작업이 가능합니다. 기종과 모델에 따라 작업 방식이 달라질 수 있어, 상담 시 모델명 확인 후 안내드립니다."
    }
  ];

  return <div className="guide faq-page">
    <section className="guide-top">
      <div className="wrap">
        <small>FAQ</small>
        <h1>업소용 제빙기 청소 자주 묻는 질문</h1>
        <p>궁금하신 점들을 모아 정리했습니다. 더 상세한 상담은 <a href="tel:15777672">1577-7672</a>로 전화주세요.</p>
      </div>
    </section>
    <section className="wrap guide-section">
      {faqs.map(({question,answer,category},i) => {
        const active=activeIndex===i
      return <article className="guide-faq" key={question}>
          <h2><button type="button" aria-expanded={active} aria-controls={'answer-'+i}
            onClick={()=>setActiveIndex(active ? null : i)}>
            <span>{category}</span>{question}<b aria-hidden="true">{active?'−':'+'}</b>
          </button></h2>
          <p hidden={!active} id={'answer-'+i}>{answer}</p>
        </article>
      })}
      <div className="guide-strip">
        <div><h3>더 궁금한 점이 있으신가요?</h3>
          <p>울산·부산·양산·김해·경주 업소용 제빙기 청소 전문가가 제빙기 위생 관리 기준에 맞춰 안내드립니다.</p>
        </div>
        <div className="guide-actions"><a href="tel:15777672">전화 상담</a><BookingLink service="quote">견적 상담 신청 ↗</BookingLink></div>
      </div>
    </section>
  </div>
}
export default QA
