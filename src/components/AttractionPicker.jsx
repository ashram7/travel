import { useMemo, useState } from 'react'
import { Check, Heart, Plus } from 'lucide-react'
import Modal from './Modal'
import AttractionImage from './AttractionImage'
import FilterBar, { filterAttractions } from './FilterBar'
import { ATTRACTIONS, REGIONS } from '../data/attractions'
import { addDays, formatDay, won } from '../utils/helpers'

export default function AttractionPicker({ trip, dayIndex, favorites, onPick, onClose }) {
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState(REGIONS.includes(trip.region) ? trip.region : '전체')
  const [onlyFav, setOnlyFav] = useState(false)
  const inDay = new Set(trip.days[dayIndex].map((i) => i.attractionId).filter(Boolean))

  const list = useMemo(() => {
    const base = onlyFav ? ATTRACTIONS.filter((a) => favorites.includes(a.id)) : ATTRACTIONS
    return filterAttractions(base, { query, region })
  }, [query, region, onlyFav, favorites])

  return (
    <Modal title={`Day ${dayIndex + 1} · ${formatDay(addDays(trip.startDate, dayIndex))}에 관광지 추가`} onClose={onClose} wide>
      <FilterBar query={query} onQuery={setQuery} region={region} onRegion={setRegion} />
      <label className="toggle">
        <input type="checkbox" checked={onlyFav} onChange={(e) => setOnlyFav(e.target.checked)} />
        <span className="icon-line"><Heart size={16} className="ic-yellow" fill="currentColor" aria-hidden="true" /> 즐겨찾기만 보기</span>
      </label>
      {list.length === 0 ? (
        <p className="empty small muted">조건에 맞는 관광지가 없어요.</p>
      ) : (
        <ul className="pick-list">
          {list.map((a) => {
            const added = inDay.has(a.id)
            return (
              <li key={a.id} className="pick-item">
                <AttractionImage attraction={a} className="thumb" />
                <div className="pick-info">
                  <strong>{a.name}</strong>
                  <span className="muted">{a.region} · {a.category} · {a.fee ? won(a.fee) : '무료'}</span>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${added ? '' : 'btn-primary'}`}
                  onClick={() => onPick(a)}
                >
                  {added ? <><Check size={15} aria-hidden="true" /> 또 추가</> : <><Plus size={15} aria-hidden="true" /> 추가</>}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </Modal>
  )
}
