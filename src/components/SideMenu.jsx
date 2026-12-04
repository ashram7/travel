import { useEffect, useRef } from 'react'
import { ChevronRight, Heart, Monitor, Moon, Plus, Sun, X } from 'lucide-react'
import { REGION_ICON } from './icons'
import { LogoMark } from './Logo'
import { REGIONS } from '../data/attractions'
import pkg from '../../package.json'

export const THEME_OPTIONS = [
  { id: 'light', label: '밝은 모드', short: '밝게', icon: Sun },
  { id: 'dark', label: '다크 모드', short: '어둡게', icon: Moon },
  { id: 'auto', label: '자동 (시스템)', short: '자동', icon: Monitor },
]

/** 햄버거 메뉴: 왼쪽에서 열리는 내비게이션 서랍 */
export default function SideMenu({ open, onClose, tabs, tab, onTab, onFavorites, onCreateTrip, onRegion, favoritesCount, upcoming, theme, onTheme }) {
  const closeBtn = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement
    closeBtn.current?.focus()
    const onKey = (e) => e.key === 'Escape' && closeRef.current()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      opener?.focus?.()
    }
  }, [open])

  const run = (fn) => () => {
    onClose()
    fn()
  }

  return (
    <div className={`drawer-root ${open ? 'open' : ''}`} inert={!open}>
      <div className="drawer-backdrop" onClick={onClose} />
      <aside id="side-menu" className="drawer" role="dialog" aria-modal="true" aria-label="전체 메뉴">
        <div className="drawer-head">
          <span className="drawer-logo"><LogoMark size={26} /> 여행 플래너</span>
          <button ref={closeBtn} type="button" className="drawer-close" onClick={onClose} aria-label="메뉴 닫기"><X size={22} /></button>
        </div>

        <div className="drawer-body">
          {upcoming && (
            <button type="button" className="drawer-upcoming" onClick={run(() => upcoming.open())}>
              <span>다가오는 여행</span>
              <strong>{upcoming.title}</strong>
              <em>{upcoming.dday}</em>
            </button>
          )}

          <nav aria-label="메뉴">
            <ul className="drawer-list">
              {tabs.map((t) => {
                const Icon = t.icon
                return (
                  <li key={t.id}>
                    <button type="button" className={tab === t.id ? 'active' : ''} aria-current={tab === t.id ? 'page' : undefined} onClick={run(() => onTab(t.id))}>
                      <Icon size={20} aria-hidden="true" /> <span>{t.label}</span> <ChevronRight size={16} className="chev" aria-hidden="true" />
                    </button>
                  </li>
                )
              })}
              <li>
                <button type="button" onClick={run(onFavorites)}>
                  <Heart size={20} aria-hidden="true" /> <span>즐겨찾기</span>
                  {favoritesCount > 0 && <em className="quick-count">{favoritesCount}</em>}
                  <ChevronRight size={16} className="chev" aria-hidden="true" />
                </button>
              </li>
            </ul>
          </nav>

          <button type="button" className="btn btn-primary btn-block drawer-cta" onClick={run(onCreateTrip)}>
            <Plus size={18} aria-hidden="true" /> 새 여행 만들기
          </button>

          <p className="drawer-label">지역 바로가기</p>
          <div className="drawer-regions">
            {REGIONS.map((r) => {
              const Icon = REGION_ICON[r]
              return (
                <button key={r} type="button" className="chip chip-sm" onClick={run(() => onRegion(r))}>
                  <Icon size={14} aria-hidden="true" /> {r}
                </button>
              )
            })}
          </div>

          <p className="drawer-label" id="drawer-theme">화면 테마</p>
          <div className="theme-switch small" role="radiogroup" aria-labelledby="drawer-theme">
            {THEME_OPTIONS.map((o) => {
              const Icon = o.icon
              return (
                <button key={o.id} type="button" role="radio" aria-checked={theme === o.id} className={theme === o.id ? 'active' : ''} onClick={() => onTheme(o.id)}>
                  <Icon size={16} aria-hidden="true" /> {o.short}
                </button>
              )
            })}
          </div>
        </div>

        <p className="drawer-foot">v{pkg.version} · 데이터는 이 브라우저에만 저장돼요</p>
      </aside>
    </div>
  )
}
