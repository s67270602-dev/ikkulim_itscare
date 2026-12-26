import React, {useState,useEffect,useRef} from 'react'
import {Link} from 'react-router-dom'
import BookingLink from '../components/BookingLink'
import {pricePlans,processSteps} from '../care'

const media='/media/'
const work=[
 ['inside','기기 점검','덮개를 열고 급수관과 제빙판의 상태를 살핍니다.'],
 ['open','제빙기 분해','장비 구조에 맞춰 세척할 부품을 분리합니다.'],
 ['brush','디테일링 세척','작은 솔로 물이 지나는 부품의 안쪽까지 닦습니다.'],
 ['water','고압 세척','수압을 조절해 저장고와 세척 부위의 이물질을 씻어냅니다.'],
 ['steam','스팀 소독','세척한 부위에 고온 스팀을 분사해 소독합니다.'],
 ['finish','제빙판 점검','조립 후 제빙과 탈빙이 정상적으로 되는지 확인합니다.']
]
function Hero(){
 const player=useRef<HTMLVideoElement>(null)
 const [playing,set]=useState(false)
 const [loaded,load]=useState(false)
 useEffect(()=>{
  const el=player.current!, pref=matchMedia('(prefers-reduced-motion: reduce)')
  function start(){if(pref.matches) el.pause();else el.play().catch(()=>set(false))}
  start();pref.addEventListener('change',start)
  return ()=>pref.removeEventListener('change',start)
 },[])
 return <section className="hero">
  <video ref={player} muted playsInline loop preload="none" poster="/media/cover.webp" aria-label="제빙기 분해 및 세척 현장" onPlaying={()=>{set(true);load(true)}} onPause={()=>set(false)}>
   <source media="(max-width: 700px)" src="/media/field-tall.mp4"/><source src="/media/field-wide.mp4"/>
  </video>
  <div className="wrap">
   <small>울산 · 업소용 제빙기 청소 전문</small>
   <h1>카페의 첫 잔은<br/>깨끗한 얼음부터.</h1>
   <p>대형 제빙기 분해 세척부터 정기관리까지<br/>매장 운영 시간에 맞춰 방문 일정을 상담합니다.</p>
   <div className="actions"><Link to="/services">청소 가격 확인</Link><BookingLink>온라인 예약 ↗</BookingLink></div>
   <button className="pause" onClick={()=>playing?player.current?.pause():player.current?.play().catch(()=>set(false))}>{playing?'Ⅱ  영상 정지':loaded?'▶  이어보기':'▶  현장 영상 재생'}</button>
  </div>
 </section>
}
function Film({name,title,time}:{name:string,title:string,time:string}){
 const [active,start]=useState(false)
 const src=media+name
 return <article>{active?<video className="film" autoPlay controls playsInline aria-label={title}>
 <source media="(max-width: 700px)" src={src+'-tall.mp4'}/><source src={src+'-wide.mp4'}/></video>:
 <button className="film" aria-label={title+' 재생'} onClick={()=>start(true)}>
 <picture><source media="(max-width:700px)" srcSet={src+'-tall.webp'}/><img loading="lazy" src={src+'-wide.webp'} alt=""/></picture><span>▶　{time}</span></button>}
 <h3>{title}</h3></article>
}
function Compare(){
 const [value,set]=useState(48)
 return <div className="compare">
 <img loading="lazy" src="/media/after.webp" alt="세척 후 분사관"/>
 <img loading="lazy" src="/media/before.webp" alt="세척 전 분사관" style={{clipPath:'inset(0 '+(100-value)+'% 0 0)'}}/>
 <span>세척 전</span><span>세척 후</span>
 <div style={{left:value+'%'}}><b>↔</b></div>
 <input type="range" min="0" max="100" value={value} onChange={e=>set(+e.target.value)} aria-label="세척 전 사진 표시 비율"/>
 </div>
}
export default function Main(){
 return <div className="ice">
 <Hero/>
 <section className="wrap blockIce">
 <small>ITSCARE FILM</small><h2>영상으로 보는 제빙기 관리</h2>
 <div className="duo"><Film name="intro" title="이끌림잇츠케어 제빙기 청소 소개" time="0:34"/><Film name="report" title="식약처 얼음 수거·검사 결과 알아보기" time="0:54"/></div>
 </section>
 <section className="mist"><div className="wrap blockIce duo align">
 <div><small>BEFORE &amp; AFTER</small><h2>물이 흐르는 작은 구멍까지</h2><p>얼음이 만들어지는 동안 물이 지나는 분사관입니다. 겉에서는 잘 보이지 않는 물때와 틈새 오염을 분해한 뒤 확인합니다.</p><p>가운데 선을 움직여 실제 작업 전후를 비교해 보세요.</p><Link to="/process">제빙기 위생 정보 보기 →</Link></div>
 <Compare/></div></section>
 <section className="wrap blockIce"><small>현장 작업 사례</small><h2>기계를 열어야 보이는 곳까지</h2>
 <div className="work">{work.map(([key,title,caption])=><article key={key}><img src={media+key+'.webp'} alt={'업소용 제빙기 '+title+' 현장'} loading="lazy"/><h3>{title}</h3><p>{caption}</p></article>)}</div>
 <details><summary>9단계 분해 세척 과정 자세히 보기</summary>{processSteps.map(s=><p key={s.number}><strong>{s.number}　{s.title}</strong>　{s.detail}</p>)}</details>
 </section>
 <section className="mist"><div className="wrap blockIce duo align">
 <div><small>서비스 요금</small><h2>제빙기 청소 가격</h2><p>부가세 포함 기준입니다. 오후 6시 이후 야간 작업은 30,000원이 추가됩니다. 용량이 모호하면 모델명을 알려주세요.</p><div className="actions"><BookingLink>예약 신청 ↗</BookingLink><Link to="/services">요금 상세 보기</Link></div></div>
 <div className="rates">{pricePlans.map(x=><div key={x.name}><div><strong>{x.name}</strong><p>{x.detail}</p></div><b>{x.price}</b></div>)}</div>
 </div></section>
 <section className="wrap blockIce duo align"><img className="portrait" src="/media/cover.webp" loading="lazy" alt="카페에서 대형 제빙기를 분해하는 이끌림잇츠케어 기사"/>
 <div><small>제빙기 정기관리</small><h2>카페 사용량에 맞춰<br/>1~3개월마다</h2><p>얼음을 많이 쓰는 여름에는 매월, 사용량이 줄어드는 계절에는 2~3개월마다 방문하는 방식으로 조정할 수 있습니다. 위생관리를 위해 3개월을 넘기지 않도록 권장합니다.</p>
 <h3>정기관리 선택 시 20,000원 할인</h3><BookingLink service="regular">정기관리 상담 신청 ↗</BookingLink>
 <details><summary>업종별 방문 안내</summary><p>카페 · 베이커리 · 맥주 전문점<br/>얼음 사용량과 영업 종료 시간을 기준으로 야간 작업을 협의합니다.</p><p>학교 · 관공서 · 기업<br/>시설 이용 시간과 출입 절차에 맞춰 방문합니다.</p><p>호텔 · 병원<br/>장비별 사용 시간에 따라 여러 대의 작업 순서를 조율합니다.</p></details></div></section>
 {/* 4. Reviews Section */}
      <section className="py-12 md:py-24 bg-white">
        <div className="container mx-auto px-5 md:px-6 max-w-[1200px]">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-2xl md:text-4xl font-black text-gray-900 mb-3 break-keep leading-tight">
              업소용 제빙기 청소 <span className="text-[#0069D9]">실제 이용 후기</span>
            </h2>
            <p className="text-gray-500 text-[15px] md:text-base">
              직접 경험하신 사장님들의 생생한 후기입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              {
                text: "여름철 위생 점검 걱정이 컸는데, 정기 관리 덕분에 마음 편하게 장사합니다.",
                author: "울산 삼산 B 호프 사장님"
              },
              {
                text: "얼음에서 나던 냄새가 싹 사라졌어요. 손님들이 얼음이 더 투명해졌다고 좋아하십니다.",
                author: "해운대 A 카페 사장님"
              },
              {
                text: "기사님이 정말 꼼꼼하게 분해해서 청소해주시는 걸 보고 믿음이 갔습니다.",
                author: "양산 물금 C 레스토랑 사장님"
              },
              {
                text: "지인 소개로 이용했는데, 보이지 않는 곳까지 완벽하게 청소해주셔서 놀랐습니다.",
                author: "김해 장유 D 베이커리 사장님"
              }
            ].map((review, idx) => (
              <div key={idx} className="bg-[#F8F9FA] p-6 rounded-2xl border border-gray-100 flex flex-col justify-between h-full hover:border-blue-100 transition-colors">
                <div>
                  <div className="flex text-[#FFC107] text-sm mb-3 space-x-1">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                  <p className="text-gray-700 text-[15px] font-medium leading-relaxed mb-6 break-keep">
                    "{review.text}"
                  </p>
                </div>
                <div className="text-sm font-bold text-gray-500 border-t border-gray-200 pt-4 mt-auto">
                  - {review.author}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
 <section className="deep"><div className="wrap blockIce"><small>방문 지역과 예약</small><h2>울산 전 지역 방문<br/><span className="visit-consult">부산·양산·김해·경주는 일정 상담 후 방문</span></h2>
 <p>이끌림잇츠케어는 업소용 제빙기 내부를 분해 점검하고 세척과 소독을 진행합니다. 예약 신청 후 담당자와 일정을 협의하고 확정 안내 문자를 받으면 예약이 확정됩니다.</p>
 <div className="actions"><BookingLink>제빙기 예약 신청 ↗</BookingLink><Link to="/contact">견적 문의</Link></div>
 <nav><Link to="/service-area">방문 가능 지역</Link><Link to="/qa">자주 묻는 질문</Link><a href="tel:15777672">1577-7672</a></nav>
 </div></section></div>
}
