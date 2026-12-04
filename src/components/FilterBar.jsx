import { Search, X } from 'lucide-react'
import { CATEGORIES, REGIONS } from '../data/attractions'

export default function FilterBar({ query, onQuery, region, onRegion, category, onCategory, showRegion = true }) {
  return (
    <div className="filter-bar">
      <div className="search-box">
        <Search size={20} className="ic" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="지역, 관광지, 태그 검색 (예: 부산, 야경, 한옥)"
          aria-label="관광지 검색"
        />
        {query && (
          <button type="button" className="icon-btn small" onClick={() => onQuery('')} aria-label="검색어 지우기"><X size={18} /></button>
        )}
      </div>
      {showRegion && (
        <div className="chip-row" role="group" aria-label="지역 선택">
          {['전체', ...REGIONS].map((r) => (
            <button key={r} type="button" className={`chip ${region === r ? 'active' : ''}`} onClick={() => onRegion(r)}>
              {r}
            </button>
          ))}
        </div>
      )}
      {onCategory && (
        <div className="chip-row" role="group" aria-label="분류 선택">
          {['전체', ...CATEGORIES].map((c) => (
            <button key={c} type="button" className={`chip chip-sm ${category === c ? 'active' : ''}`} onClick={() => onCategory(c)}>
              {c}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export function filterAttractions(list, { query = '', region = '전체', category = '전체' }) {
  const q = query.trim().toLowerCase()
  return list.filter((a) => {
    if (region !== '전체' && a.region !== region) return false
    if (category !== '전체' && a.category !== category) return false
    if (!q) return true
    return [a.name, a.region, a.desc, a.category, ...a.tags].some((s) => s.toLowerCase().includes(q))
  })
}
