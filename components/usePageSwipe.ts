import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { NAV_LINKS } from '../constants'

const controls = 'a,button,input,textarea,select,label,form,iframe,video,audio,summary,.compare,.hg-test,.hg-screen,.film,[contenteditable],[role="slider"],[role="button"]'

export function usePageSwipe() {
  const main = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const page = NAV_LINKS.findIndex(item => item.path === (pathname.replace(/\/$/, '') || '/'))
  const [tip, setTip] = useState(false)

  useEffect(() => {
    const el = main.current
    if (!el || page < 0) return
    const mobile = matchMedia('(max-width: 1023px)')
    const blocked = () => !mobile.matches || document.fullscreenElement ||
      document.querySelector('[aria-modal="true"],dialog[open],header [aria-expanded="true"]') ||
      (window.visualViewport?.scale ?? 1) > 1.01
    let start: { x:number; y:number; id:number; time:number } | undefined
    let timer: number | undefined
    const clear = () => { start = undefined }
    const hide = () => { clear(); setTip(false) }
    try {
      if (mobile.matches && navigator.maxTouchPoints && !localStorage.getItem('ice:swipe-tip')) {
        localStorage.setItem('ice:swipe-tip','1')
        setTip(true)
        timer = window.setTimeout(hide, 3000)
      }
    } catch { /* Browsing without local storage still supports gestures. */ }
    function begin(e:TouchEvent) {
      hide()
      if (e.touches.length !== 1 || blocked() || (e.target as Element).closest(controls)) return
      const t=e.touches[0]
      if(t.clientX < 30 || t.clientX > innerWidth - 30) return
      start={ x:t.clientX, y:t.clientY, id:t.identifier, time:e.timeStamp }
    }
    function move(e:TouchEvent) {
      if(!start) return
      if(e.touches.length !== 1) return clear()
      const dx=Math.abs(e.touches[0].clientX-start.x), dy=Math.abs(e.touches[0].clientY-start.y)
      if(dy>10 && dy>dx) return clear()
      if(dx>7 && dx>dy*2 && e.cancelable) e.preventDefault()
    }
    function finish(e:TouchEvent) {
      const origin=start
      clear()
      if(!origin || e.touches.length || blocked() || e.defaultPrevented || e.timeStamp-origin.time>800) return
      const t=e.changedTouches[0]
      if(t.identifier!==origin.id || !window.getSelection()?.isCollapsed) return
      const dx=t.clientX-origin.x, dy=t.clientY-origin.y
      if(Math.abs(dx)<Math.max(64,innerWidth*.18) || Math.abs(dx)<Math.abs(dy)*2) return
      const next=NAV_LINKS[page+(dx<0?1:-1)]
      if(!next) return
      navigate(next.path)
      if(matchMedia('(prefers-reduced-motion: no-preference)').matches) {
        el?.animate?.([{transform:'translateX('+(dx<0?22:-22)+'px)',opacity:.65},{transform:'none',opacity:1}],{duration:190,easing:'ease-out'})
      }
    }
    el.addEventListener('touchstart',begin,{passive:true})
    el.addEventListener('touchmove',move,{passive:false})
    el.addEventListener('touchend',finish,{passive:true})
    el.addEventListener('touchcancel',clear)
    window.addEventListener('scroll',hide,{passive:true})
    return () => {
      window.clearTimeout(timer)
      el.removeEventListener('touchstart',begin)
      el.removeEventListener('touchmove',move)
      el.removeEventListener('touchend',finish)
      el.removeEventListener('touchcancel',clear)
      window.removeEventListener('scroll',hide)
      setTip(false)
    }
  },[navigate,page])
  return {main,tip}
}
