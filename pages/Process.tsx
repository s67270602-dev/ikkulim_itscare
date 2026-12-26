import React, { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import BookingLink from '../components/BookingLink'
import './Process.css'

const parts = [
  ['plate', '제빙판', '얼음이 만들어지는 격자 사이', '각 칸의 모서리에 쌓인 물때와 얼룩을 살펴보세요.'],
  ['pipe', '분사관', '물이 나오는 작은 구멍', '분사구 주변과 관 안쪽에 이물질이 끼어 있는지 확인하세요.'],
  ['bin', '얼음 저장고', '얼음에 가려지는 벽면과 바닥', '얼음을 비운 뒤 안쪽 벽과 바닥이 만나는 틈까지 살펴보세요.'],
]

const checks = [
  '얼음에서 불쾌한 냄새가 난다.',
  '얼음이 탁하거나 투명도가 떨어진다.',
  '얼음에 미세한 이물감이 느껴진다.',
  '제빙기 내부 벽면에 물때나 슬라임이 보인다.',
  '최근 3개월 이상 내부 점검을 하지 않았다.',
]

function GuideFilm() {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  const title = '제빙기 위생 점검과 부위별 관리 방법'
  async function play() {
    const player = video.current!
    // Pick the appropriate file at playback time if the viewport has changed.
    player.load()
    setStarted(true)
    try {
      await player.play()
      player.focus({ preventScroll: true })
    } catch {
      if (player.error || player.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) setFailed(true)
    }
  }

  return <figure className="hg-film">
    <div className="hg-screen">
      <video ref={video} playsInline controls={started} preload="none" aria-label={title}
        onError={event => { if (event.currentTarget.error) setFailed(true) }}>
        <source media="(max-width: 700px) and (orientation: portrait)" src="/media/hygiene-tall.mp4" type="video/mp4" />
        <source src="/media/hygiene-wide.mp4" type="video/mp4" />
      </video>
      {failed ? <a className="hg-fallback" href="/media/hygiene-wide.mp4">영상 파일 직접 열기 ↗</a> :
        !started && <button type="button" onClick={play} aria-label={title + ' 재생'}>
          <picture>
            <source media="(max-width: 700px) and (orientation: portrait)" srcSet="/media/hygiene-tall.webp" />
            <img src="/media/hygiene-wide.webp" alt="" fetchPriority="high" />
          </picture>
          <svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="white"/><path d="M26 20 Q24 19 24 22V42Q24 45 27 43L44 33Q46 32 44 30Z" fill="currentColor"/></svg>
          <span>01:01</span>
        </button>}
    </div>
  </figure>
}

function SelfCheck() {
  const [selected, setSelected] = useState<boolean[]>(() => checks.map(() => false))
  const count = selected.filter(Boolean).length
  return <div className="hg-test">
    <div className="hg-test-head">
      <h3>제빙기 오염 자가 진단 체크리스트</h3>
      <button type="button" disabled={!count} onClick={() => setSelected(checks.map(() => false))}>초기화</button>
    </div>
    {checks.map((text, i) => <label key={text}>
      <input type="checkbox" checked={selected[i]} onChange={() =>
        setSelected(old => old.map((v, n) => n === i ? !v : v))} />
      <span>{text}</span>
    </label>)}
    <div className="hg-result" role="status">
      <strong>{count} / 5</strong>
      {count ? count + '개 항목에 해당합니다. 내부 점검을 권장합니다.' : '한 가지라도 해당된다면 내부 점검을 권장합니다.'}
    </div>
    <div className="hg-links">
      <Link to="/services">청소 가격 확인</Link>
      <BookingLink service="quote">상담 신청 ↗</BookingLink>
    </div>
  </div>
}

function Comparison() {
  const [position, setPosition] = useState(50)
  return <figure>
    <div className="compare">
      <img loading="lazy" src="/media/hygiene-after.webp" alt="세척 후 깨끗해진 제빙기 내부 격자" />
      <img loading="lazy" src="/media/hygiene-before.webp" alt="세척 전 격자 틈에 쌓인 오염" style={{clipPath:'inset(0 '+(100-position)+'% 0 0)'}} />
      <span>세척 전</span><span>세척 후</span>
      <div style={{left:position+'%'}}><b>↔</b></div>
      <input type="range" min="0" max="100" value={position} onChange={e => setPosition(+e.target.value)}
        aria-label="세척 전 사진 표시 비율" aria-valuetext={'세척 전 '+position+'%, 세척 후 '+(100-position)+'%'} />
    </div>
    <figcaption>가운데 선을 좌우로 움직여 격자 사이를 비교해 보세요.</figcaption>
  </figure>
}

export default function Process() {
  return <div className="hygiene">
    <section className="hg-hero">
      <div className="wrap hg-intro">
        <div className="hg-title">
          <div className="hg-eyebrow">제빙기 위생 가이드</div>
          <h1>왜 업소용 제빙기<br/> <em>위생관리</em>가 필수일까요?</h1>
        </div>
        <GuideFilm />
        <div className="hg-lead">
          <p>얼음은 음료와 함께 직접 제공되는 만큼, 제빙기 내부 위생관리는 매장 신뢰와 직결됩니다. 영상에서 부위별로 어디를 점검하고 어떻게 세척하는지 확인해 보세요.</p>
          <a href="#self-check">우리 매장 자가 진단
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7"/></svg>
          </a>
        </div>
      </div>
    </section>
    <section className="wrap blockIce">
      <div className="hg-eyebrow">현장 사진으로 보는 오염 부위</div>
      <h2>물이 지나고 얼음이 닿는 세 곳</h2>
      <div className="hg-photos">
        {parts.map(([id, name, alt, description], i) => <article key={id}>
          <img loading="lazy" src={'/media/hygiene-'+id+'.webp'} alt={name+' 세척 전 모습, '+alt} />
          <h3><span>0{i+1}</span>{name}</h3>
          <p>{description}</p>
        </article>)}
      </div>
    </section>
    <section id="self-check" className="mist">
      <div className="wrap blockIce hg-pair">
        <div>
          <div className="hg-eyebrow">매장 자가 점검</div>
          <h2>우리 매장 제빙기,<br/>지금 점검이 필요할까요?</h2>
          <p>수질과 사용량, 내부 습도에 따라 오염이 쌓이는 속도는 달라집니다. 최근 사용하면서 눈에 띈 변화를 모두 선택해 보세요.</p>
        </div>
        <SelfCheck />
      </div>
    </section>
    <section className="wrap blockIce hg-pair hg-compare">
      <Comparison />
      <div>
        <div className="hg-eyebrow">실제 세척 전후</div>
        <h2>격자 틈에 남은 얼룩까지</h2>
        <p>같은 현장에서 촬영한 제빙기 내부입니다. 칸과 칸이 만나는 곳에 남아 있던 물때가 세척 후 어떻게 달라졌는지 확인해 보세요.</p>
        <p>기기 구조와 오염 상태에 맞춰 부품을 분리하고, 작은 틈은 솔로 닦습니다. 부위에 따라 고압 세척과 스팀 소독을 진행합니다.</p>
        <Link className="hg-text-link" to="/services">9단계 세척 과정과 요금 보기 →</Link>
      </div>
    </section>
    <section className="hg-care">
      <div className="wrap blockIce hg-pair">
        <div>
          <div className="hg-eyebrow">제빙기 정기관리</div>
          <h2>청결한 얼음은<br/>고객과의 약속입니다</h2>
          <h3>매장 위생 신뢰 유지</h3>
          <p>얼음 품질을 꾸준히 관리할 수 있도록 마지막 점검 날짜와 세척한 부위를 기록해 두세요.</p>
          <h3>기기 효율·수명 관리</h3>
          <p>물때와 스케일이 쌓이지 않도록 매장 사용량에 맞춰 1~3개월 간격으로 정기 방문을 신청할 수 있습니다.</p>
          <div className="hg-links">
            <BookingLink service="regular">정기관리 상담 ↗</BookingLink>
            <BookingLink>청소 예약 신청 ↗</BookingLink>
          </div>
        </div>
        <img loading="lazy" src="/media/hygiene-field.webp" alt="이끌림잇츠케어 기사가 대형 제빙기의 제빙판을 점검하는 현장" />
      </div>
    </section>
  </div>
}
