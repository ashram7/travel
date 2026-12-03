import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { ATTRACTIONS } from './data/attractions'
import AttractionCard from './components/AttractionCard'
import FilterBar, { filterAttractions } from './components/FilterBar'
import AddToTripModal from './components/AddToTripModal'
import TripForm from './components/TripForm'
import TripList from './components/TripList'
import TripDetail, { makeItemFromAttraction } from './components/TripDetail'
import { dayCount, resizeDays, uid } from './utils/helpers'

const TABS = [
  { id: 'explore', label: '탐색', icon: '🔍' },
  { id: 'favorites', label: '즐겨찾기', icon: '♥' },
  { id: 'trips', label: '내 일정', icon: '🗓️' },
]

export default function App() {
  const [trips, setTrips] = useLocalStorage('travel-planner:trips', [])
  const [favorites, setFavorites] = useLocalStorage('travel-planner:favorites', [])
  const [tab, setTab] = useState('explore')
  const [activeTripId, setActiveTripId] = useState(null)

  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('전체')
  const [category, setCategory] = useState('전체')

  const [adding, setAdding] = useState(null) // 일정에 추가할 관광지
  const [tripForm, setTripForm] = useState(null) // { trip?: Trip, pendingAttraction?: Attraction }
  const [toast, setToast] = useState('')
  const toastTimer = useRef()

  const notify = useCallback((msg) => {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2200)
  }, [])
  useEffect(() => () => clearTimeout(toastTimer.current), [])

  const activeTrip = trips.find((t) => t.id === activeTripId)

  const filtered = useMemo(() => filterAttractions(ATTRACTIONS, { query, region, category }), [query, region, category])
  const favoriteList = useMemo(() => ATTRACTIONS.filter((a) => favorites.includes(a.id)), [favorites])

  const toggleFavorite = (id) => {
    const on = favorites.includes(id)
    setFavorites(on ? favorites.filter((f) => f !== id) : [...favorites, id])
    notify(on ? '즐겨찾기에서 삭제했어요' : '즐겨찾기에 추가했어요 ♥')
  }

  const updateTrip = (trip) =>
    setTrips((list) => list.map((t) => (t.id === trip.id ? { ...trip, updatedAt: Date.now() } : t)))

  const addAttractionToTrip = (tripId, dayIndex, attraction, time = '') => {
    setTrips((list) =>
      list.map((t) => {
        if (t.id !== tripId) return t
        const days = t.days.map((d) => [...d])
        days[dayIndex].push(makeItemFromAttraction(attraction, t.people, time))
        return { ...t, days, updatedAt: Date.now() }
      }),
    )
  }

  const saveTripForm = (data) => {
    const n = dayCount(data.startDate, data.endDate)
    if (tripForm.trip) {
      const old = tripForm.trip
      updateTrip({ ...old, ...data, days: resizeDays(old.days, n) })
      notify('여행 정보를 저장했어요')
    } else {
      const trip = { id: uid(), ...data, days: Array.from({ length: n }, () => []), expenses: [], createdAt: Date.now(), updatedAt: Date.now() }
      const pending = tripForm.pendingAttraction
      if (pending) trip.days[0].push(makeItemFromAttraction(pending, trip.people))
      setTrips((list) => [...list, trip])
      notify(pending ? `'${trip.title}' Day 1에 ${pending.name} 추가됨` : `'${trip.title}' 여행을 만들었어요`)
      if (!pending) {
        setActiveTripId(trip.id)
        setTab('trips')
      }
    }
    setTripForm(null)
  }

  const deleteTrip = (trip) => {
    if (!window.confirm(`'${trip.title}' 여행을 삭제할까요?\n일정과 경비가 모두 삭제됩니다.`)) return
    setTrips((list) => list.filter((t) => t.id !== trip.id))
    setActiveTripId(null)
    notify('여행을 삭제했어요')
  }

  const goTab = (id) => {
    setTab(id)
    if (id === 'trips' && tab === 'trips') setActiveTripId(null)
    window.scrollTo({ top: 0 })
  }

  const renderGrid = (list) => (
    <div className="attraction-grid">
      {list.map((a) => (
        <AttractionCard
          key={a.id}
          attraction={a}
          isFavorite={favorites.includes(a.id)}
          onToggleFavorite={toggleFavorite}
          onAdd={setAdding}
        />
      ))}
    </div>
  )

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <button type="button" className="logo" onClick={() => goTab('explore')}>
            ✈️ <span>여행 플래너</span>
          </button>
          <nav className="top-nav" aria-label="주요 메뉴">
            {TABS.map((t) => (
              <button key={t.id} type="button" className={tab === t.id ? 'active' : ''} onClick={() => goTab(t.id)}>
                {t.icon} {t.label}
                {t.id === 'favorites' && favorites.length > 0 && <em className="nav-count">{favorites.length}</em>}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="container">
        {tab === 'explore' && (
          <section>
            <div className="hero">
              <h1>어디로 떠나볼까요?</h1>
              <p>지역별 관광지를 둘러보고, 마음에 드는 곳을 날짜별 일정에 담아보세요.</p>
            </div>
            <FilterBar
              query={query} onQuery={setQuery}
              region={region} onRegion={setRegion}
              category={category} onCategory={setCategory}
            />
            <p className="result-count muted">관광지 {filtered.length}곳</p>
            {filtered.length ? renderGrid(filtered) : (
              <div className="empty">
                <div className="empty-icon">🧭</div>
                <p>검색 결과가 없어요.</p>
                <button type="button" className="btn" onClick={() => { setQuery(''); setRegion('전체'); setCategory('전체') }}>필터 초기화</button>
              </div>
            )}
          </section>
        )}

        {tab === 'favorites' && (
          <section>
            <div className="section-head">
              <div>
                <h2>즐겨찾기</h2>
                <p className="muted">{favoriteList.length}곳 저장됨</p>
              </div>
            </div>
            {favoriteList.length ? renderGrid(favoriteList) : (
              <div className="empty">
                <div className="empty-icon">♡</div>
                <p>즐겨찾기한 관광지가 없어요.</p>
                <p className="muted">관광지 카드의 ♡ 버튼을 눌러 저장해 보세요.</p>
                <button type="button" className="btn btn-primary" onClick={() => goTab('explore')}>관광지 둘러보기</button>
              </div>
            )}
          </section>
        )}

        {tab === 'trips' && (
          activeTrip ? (
            <TripDetail
              trip={activeTrip}
              favorites={favorites}
              onUpdate={updateTrip}
              onEdit={() => setTripForm({ trip: activeTrip })}
              onDelete={() => deleteTrip(activeTrip)}
              onBack={() => setActiveTripId(null)}
              notify={notify}
            />
          ) : (
            <TripList trips={trips} onOpen={setActiveTripId} onCreate={() => setTripForm({})} />
          )
        )}
      </main>

      <nav className="bottom-nav" aria-label="하단 메뉴">
        {TABS.map((t) => (
          <button key={t.id} type="button" className={tab === t.id ? 'active' : ''} onClick={() => goTab(t.id)}>
            <span className="bn-icon">{t.icon}</span>
            <span>{t.label}</span>
            {t.id === 'favorites' && favorites.length > 0 && <em className="nav-count">{favorites.length}</em>}
          </button>
        ))}
      </nav>

      {adding && (
        <AddToTripModal
          attraction={adding}
          trips={trips}
          onClose={() => setAdding(null)}
          onCreateTrip={() => { setTripForm({ pendingAttraction: adding }); setAdding(null) }}
          onAdd={(tripId, dayIndex, time) => {
            addAttractionToTrip(tripId, dayIndex, adding, time)
            const t = trips.find((x) => x.id === tripId)
            notify(`'${t.title}' Day ${dayIndex + 1}에 ${adding.name} 추가됨`)
            setAdding(null)
          }}
        />
      )}

      {tripForm && (
        <TripForm
          trip={tripForm.trip}
          defaultRegion={tripForm.pendingAttraction?.region ?? region}
          onSave={saveTripForm}
          onClose={() => setTripForm(null)}
        />
      )}

      <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">{toast}</div>
    </div>
  )
}
