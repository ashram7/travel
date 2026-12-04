import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import AttractionImage from './AttractionImage'

/**
 * 지역별 추천 관광지 캐러셀.
 * - 터치: 브라우저 기본 스크롤 + scroll-snap으로 플리킹
 * - 마우스: 포인터 드래그로 넘기고, 놓으면 가장 가까운(또는 끈 방향의) 카드에 맞춤
 * - 좌우 화살표, 페이지 점, 키보드(←/→) 지원
 */
export default function PickCarousel({ items, countByRegion, onSelect }) {
  const track = useRef(null)
  const drag = useRef(null)
  const suppressClick = useRef(false)
  const [dragging, setDragging] = useState(false)
  const [page, setPage] = useState(0)
  const [pages, setPages] = useState(items.length)

  const stride = () => {
    const el = track.current
    const [a, b] = el.children
    return b ? b.offsetLeft - a.offsetLeft : el.clientWidth
  }

  const measure = useCallback(() => {
    const el = track.current
    if (!el) return
    const s = stride()
    const perView = Math.max(1, Math.round(el.clientWidth / s))
    setPages(Math.max(1, items.length - perView + 1))
    const max = el.scrollWidth - el.clientWidth
    setPage(el.scrollLeft >= max - 4 ? items.length - perView : Math.round(el.scrollLeft / s))
  }, [items.length])

  useEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    return () => ro.disconnect()
  }, [measure])

  const goTo = (i) => {
    const el = track.current
    const target = Math.max(0, Math.min(i, pages - 1))
    el.scrollTo({ left: el.children[target].offsetLeft - el.children[0].offsetLeft, behavior: 'smooth' })
  }

  // 마우스 드래그 (터치는 기본 스크롤에 맡김)
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    drag.current = { id: e.pointerId, x: e.clientX, left: track.current.scrollLeft, start: page, moved: false, t: performance.now() }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true
      setDragging(true)
      track.current.setPointerCapture(e.pointerId)
    }
    if (d.moved) track.current.scrollLeft = d.left - dx
  }
  const endDrag = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    if (!d.moved) return
    suppressClick.current = true
    const dx = e.clientX - d.x
    const fast = Math.abs(dx) / (performance.now() - d.t) > 0.4 // px/ms: 빠르게 튕기면 한 장 넘김
    const nearest = Math.round(track.current.scrollLeft / stride())
    const target = Math.abs(dx) > 40 || fast ? (dx < 0 ? Math.max(nearest, d.start + 1) : Math.min(nearest, d.start - 1)) : nearest
    goTo(target)
    // 부드러운 스크롤이 끝난 뒤 snap 다시 켜기
    setTimeout(() => setDragging(false), 380)
  }

  const onClickCapture = (e) => {
    if (suppressClick.current) {
      e.preventDefault()
      e.stopPropagation()
      suppressClick.current = false
    }
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(page + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(page - 1) }
  }

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label="지역별 추천 관광지" onKeyDown={onKeyDown}>
      <div
        ref={track}
        className={`carousel-track ${dragging ? 'dragging' : ''}`}
        onScroll={measure}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
      >
        {items.map((a, i) => (
          <button
            key={a.id}
            type="button"
            className="slide"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${items.length}: ${a.region} ${a.name}`}
            onClick={() => onSelect(a)}
          >
            <AttractionImage attraction={a} />
            <span className="slide-shade" aria-hidden="true" />
            <span className="badge region-badge slide-badge">{a.region}</span>
            <span className="slide-text">
              <strong>{a.name}</strong>
              <span className="slide-desc">{a.desc}</span>
              <span className="slide-meta"><MapPin size={13} aria-hidden="true" /> {a.region} 관광지 {countByRegion[a.region]}곳 보기</span>
            </span>
          </button>
        ))}
      </div>

      <div className="carousel-nav">
        <button type="button" className="carousel-arrow" onClick={() => goTo(page - 1)} disabled={page <= 0} aria-label="이전">
          <ChevronLeft size={20} />
        </button>
        <div className="carousel-dots" role="tablist" aria-label="페이지">
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} type="button" role="tab" aria-selected={i === page} aria-label={`${i + 1}번째`} className={i === page ? 'active' : ''} onClick={() => goTo(i)} />
          ))}
        </div>
        <button type="button" className="carousel-arrow" onClick={() => goTo(page + 1)} disabled={page >= pages - 1} aria-label="다음">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  )
}
