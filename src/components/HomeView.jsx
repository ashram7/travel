import { useState } from 'react'
import { CalendarDays, ChevronDown, ChevronRight, MapPin, Plus, Search } from 'lucide-react'
import AttractionImage from './AttractionImage'
import { DuoIcon, REGION_ICON } from './icons'
import { ATTRACTIONS, CATEGORIES, REGIONS } from '../data/attractions'
import { dayCount, formatRange, parseDate, toDateStr } from '../utils/helpers'

// 지역별 대표 관광지 (각 지역의 첫 번째)
const PICKS = REGIONS.map((r) => ATTRACTIONS.find((a) => a.region === r))

function upcomingTrip(trips) {
  const today = toDateStr(new Date())
  return [...trips]
    .filter((t) => t.endDate >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate))[0]
}

function dDay(trip) {
  const today = toDateStr(new Date())
  if (trip.startDate <= today) return '여행 중'
  const diff = Math.round((parseDate(trip.startDate) - parseDate(today)) / 86400000)
  return `D-${diff}`
}

export default function HomeView({ trips, favorites, onSearch, onOpenTrip, onCreateTrip, onOpenFavorites }) {
  const [region, setRegion] = useState('전체')
  const [category, setCategory] = useState('전체')
  const [query, setQuery] = useState('')
  const next = upcomingTrip(trips)

  const submit = (e) => {
    e.preventDefault()
    onSearch({ query: query.trim(), region, category })
  }

  const quick = [...REGIONS, '즐겨찾기', '전체']

  return (
    <div className="home">
      <div className="purple-band home-band">
        <div className="band-inner">
          <h1>어디로 떠나볼까요?</h1>
          <form className="home-search" onSubmit={submit} role="search">
            <div className="pill-row">
              <label className="pill-select">
                <span className="sr-only">지역 선택</span>
                <select value={region} onChange={(e) => setRegion(e.target.value)}>
                  <option value="전체">지역 선택</option>
                  {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
                <ChevronDown size={20} aria-hidden="true" />
              </label>
              <label className="pill-select">
                <span className="sr-only">분류 선택</span>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="전체">전체</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <ChevronDown size={20} aria-hidden="true" />
              </label>
            </div>
            <div className="line-search">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="관광지, 지역, 태그를 검색하세요"
                aria-label="관광지 검색"
              />
              <button type="submit" className="line-search-btn" aria-label="검색">
                <Search size={28} strokeWidth={2} />
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="container home-body">
        {next ? (
          <button type="button" className="float-card" onClick={() => onOpenTrip(next.id)}>
            <div className="float-main">
              <span className="float-sub">다가오는 여행 · {next.region}</span>
              <strong className="float-title">{next.title}</strong>
              <span className="float-sub icon-line">
                <CalendarDays size={15} aria-hidden="true" /> {formatRange(next.startDate, next.endDate)}
                {' · '}
                {dayCount(next.startDate, next.endDate) > 1
                  ? `${dayCount(next.startDate, next.endDate) - 1}박 ${dayCount(next.startDate, next.endDate)}일`
                  : '당일'}
              </span>
            </div>
            <span className="dday">{dDay(next)}</span>
          </button>
        ) : (
          <button type="button" className="float-card" onClick={onCreateTrip}>
            <div className="float-main">
              <span className="float-sub">아직 계획한 여행이 없어요</span>
              <strong className="float-title">새 여행 만들기</strong>
              <span className="float-sub">날짜를 정하고 관광지를 담아보세요</span>
            </div>
            <span className="float-plus" aria-hidden="true"><Plus size={22} strokeWidth={3} /></span>
          </button>
        )}

        <nav className="quick-grid" aria-label="지역 바로가기">
          {quick.map((name) => (
            <button
              key={name}
              type="button"
              className="quick-item"
              onClick={() => (name === '즐겨찾기' ? onOpenFavorites() : onSearch({ query: '', region: name, category: '전체' }))}
            >
              <DuoIcon icon={REGION_ICON[name]} />
              <span>
                {name === '전체' ? '전체 보기' : name}
                {name === '즐겨찾기' && favorites.length > 0 && <em className="quick-count">{favorites.length}</em>}
              </span>
            </button>
          ))}
        </nav>

        <div className="section-head compact">
          <h2>지역별 추천 관광지</h2>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onSearch({ query: '', region: '전체', category: '전체' })}>
            더보기 <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
        <div className="pick-row">
          {PICKS.map((a) => (
            <button key={a.id} type="button" className="mini-card" onClick={() => onSearch({ query: '', region: a.region, category: '전체' })}>
              <AttractionImage attraction={a} />
              <div className="mini-body">
                <strong>{a.name}</strong>
                <span className="icon-line"><MapPin size={13} aria-hidden="true" /> {a.region}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
