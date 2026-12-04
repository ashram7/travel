import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Compass, Heart, House, Menu, Search, Settings, User } from 'lucide-react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useTheme } from './hooks/useTheme'
import { ATTRACTIONS } from './data/attractions'
import AttractionCard from './components/AttractionCard'
import FilterBar, { filterAttractions } from './components/FilterBar'
import AddToTripModal from './components/AddToTripModal'
import TripForm from './components/TripForm'
import TripList from './components/TripList'
import TripDetail, { makeItemFromAttraction } from './components/TripDetail'
import HomeView, { dDay, upcomingTrip } from './components/HomeView'
import SideMenu from './components/SideMenu'
import Logo from './components/Logo'
import SettingsView from './components/SettingsView'
import { dayCount, resizeDays, uid } from './utils/helpers'

// fill: 활성 상태에서 아이콘을 채움 (Figma 하단바: 활성 = 보라 채움 아이콘)
const TABS = [
  { id: 'home', label: '홈', icon: House, fill: true },
  { id: 'search', label: '검색', icon: Search },
  { id: 'my', label: '내 여행', icon: User, fill: true },
  { id: 'settings', label: '설정', icon: Settings },
]

function TabIcon({ tab, active }) {
  const Icon = tab.icon
  return (
    <Icon
      size={24}
      strokeWidth={active && !tab.fill ? 2.6 : 2}
      fill={active && tab.fill ? 'currentColor' : 'none'}
      aria-hidden="true"
    />
  )
}

export default function App() {
  const [trips, setTrips] = useLocalStorage('travel-planner:trips', [])
  const [favorites, setFavorites] = useLocalStorage('travel-planner:favorites', [])
  const [tab, setTab] = useState('home')
  const [mySub, setMySub] = useState('trips') // 내 여행 탭: 'trips' | 'favorites'
  const [activeTripId, setActiveTripId] = useState(null)

  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('전체')
  const [category, setCategory] = useState('전체')

  const [adding, setAdding] = useState(null) // 일정에 추가할 관광지
  const [tripForm, setTripForm] = useState(null) // { trip?: Trip, pendingAttraction?: Attraction }
  const [menuOpen, setMenuOpen] = useState(false)
  const { mode: themeMode, setMode: setThemeMode, resolved: theme } = useTheme()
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
  const placeCount = trips.reduce((s, t) => s + t.days.flat().length, 0)

  const goTab = (id) => {
    if (id === 'my' && tab === 'my') setActiveTripId(null)
    setTab(id)
    window.scrollTo({ top: 0 })
  }

  const openTrip = (id) => {
    setActiveTripId(id)
    setMySub('trips')
    setTab('my') // goTab은 같은 탭에서 누르면 목록으로 돌아가므로 직접 설정
    window.scrollTo({ top: 0 })
  }

  const openFavorites = () => {
    setMySub('favorites')
    setActiveTripId(null)
    setTab('my')
    window.scrollTo({ top: 0 })
  }

  const searchRegion = (r) => {
    setQuery('')
    setRegion(r)
    setCategory('전체')
    goTab('search')
  }

  const next = upcomingTrip(trips)

  const toggleFavorite = (id) => {
    const on = favorites.includes(id)
    setFavorites(on ? favorites.filter((f) => f !== id) : [...favorites, id])
    notify(on ? '즐겨찾기에서 삭제했어요' : '즐겨찾기에 추가했어요')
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
      if (!pending) openTrip(trip.id)
    }
    setTripForm(null)
  }

  const deleteTrip = (trip) => {
    if (!window.confirm(`'${trip.title}' 여행을 삭제할까요?\n일정과 경비가 모두 삭제됩니다.`)) return
    setTrips((list) => list.filter((t) => t.id !== trip.id))
    setActiveTripId(null)
    notify('여행을 삭제했어요')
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
          <button type="button" className="logo" aria-label="여행 플래너 홈" onClick={() => goTab('home')}>
            <Logo size={34} />
          </button>
          <div className="header-right">
            <nav className="top-nav" aria-label="주요 메뉴">
              {TABS.map((t) => (
                <button key={t.id} type="button" className={tab === t.id ? 'active' : ''} aria-current={tab === t.id ? 'page' : undefined} onClick={() => goTab(t.id)}>
                  <TabIcon tab={t} active={tab === t.id} /> {t.label}
                </button>
              ))}
            </nav>
            <button type="button" className="menu-btn" onClick={() => setMenuOpen(true)} aria-label="전체 메뉴 열기" aria-expanded={menuOpen} aria-controls="side-menu">
              <Menu size={24} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {tab === 'home' && (
          <HomeView
            trips={trips}
            favorites={favorites}
            onSearch={({ query: q, region: r, category: c }) => {
              setQuery(q)
              setRegion(r)
              setCategory(c)
              goTab('search')
            }}
            onOpenTrip={openTrip}
            onCreateTrip={() => setTripForm({})}
            onOpenFavorites={openFavorites}
          />
        )}

        {tab === 'search' && (
          <section className="container">
            <div className="page-title">
              <h2>관광지 검색</h2>
              <p className="muted">마음에 드는 곳을 날짜별 일정에 담아보세요.</p>
            </div>
            <FilterBar
              query={query} onQuery={setQuery}
              region={region} onRegion={setRegion}
              category={category} onCategory={setCategory}
            />
            <p className="result-count muted">관광지 {filtered.length}곳</p>
            {filtered.length ? renderGrid(filtered) : (
              <div className="empty">
                <div className="empty-icon"><Compass size={44} strokeWidth={1.5} aria-hidden="true" /></div>
                <p>검색 결과가 없어요.</p>
                <button type="button" className="btn" onClick={() => { setQuery(''); setRegion('전체'); setCategory('전체') }}>필터 초기화</button>
              </div>
            )}
          </section>
        )}

        {tab === 'my' && (
          activeTrip ? (
            <div className="container">
              <TripDetail
                trip={activeTrip}
                favorites={favorites}
                onUpdate={updateTrip}
                onEdit={() => setTripForm({ trip: activeTrip })}
                onDelete={() => deleteTrip(activeTrip)}
                onBack={() => setActiveTripId(null)}
                notify={notify}
              />
            </div>
          ) : (
            <>
              <div className="purple-band my-band">
                <div className="band-inner">
                  <p className="band-hello">안녕하세요,</p>
                  <h2 className="band-title">나의 여행</h2>
                  <p className="band-sub">여행 계획과 즐겨찾기를 한눈에 확인하세요.</p>
                  <div className="band-stats">
                    <div><span>여행</span><strong>{trips.length}<small>개</small></strong></div>
                    <div><span>담은 장소</span><strong>{placeCount}<small>곳</small></strong></div>
                    <div><span>즐겨찾기</span><strong>{favorites.length}<small>곳</small></strong></div>
                  </div>
                </div>
              </div>
              <div className="container">
                <div className="segmented my-tabs" role="tablist">
                  <button type="button" role="tab" aria-selected={mySub === 'trips'} className={mySub === 'trips' ? 'active' : ''} onClick={() => setMySub('trips')}>
                    여행 일정
                  </button>
                  <button type="button" role="tab" aria-selected={mySub === 'favorites'} className={mySub === 'favorites' ? 'active' : ''} onClick={() => setMySub('favorites')}>
                    즐겨찾기 {favorites.length > 0 && <em className="seg-count">{favorites.length}</em>}
                  </button>
                </div>
                {mySub === 'trips' ? (
                  <TripList trips={trips} onOpen={openTrip} onCreate={() => setTripForm({})} />
                ) : favoriteList.length ? (
                  renderGrid(favoriteList)
                ) : (
                  <div className="empty">
                    <div className="empty-icon"><Heart size={44} strokeWidth={1.5} aria-hidden="true" /></div>
                    <p>즐겨찾기한 관광지가 없어요.</p>
                    <p className="muted">관광지 카드의 하트 버튼을 눌러 저장해 보세요.</p>
                    <button type="button" className="btn btn-primary" onClick={() => goTab('search')}>관광지 둘러보기</button>
                  </div>
                )}
              </div>
            </>
          )
        )}

        {tab === 'settings' && (
          <div className="container">
            <SettingsView
              trips={trips}
              themeMode={themeMode}
              theme={theme}
              onThemeMode={setThemeMode}
              favorites={favorites}
              notify={notify}
              onImport={({ trips: t, favorites: f }) => {
                setTrips(t)
                setFavorites(f)
                setActiveTripId(null)
              }}
              onReset={() => {
                setTrips([])
                setFavorites([])
                setActiveTripId(null)
              }}
            />
          </div>
        )}
      </main>

      <nav className="bottom-nav" aria-label="하단 메뉴">
        {TABS.map((t) => (
          <button key={t.id} type="button" className={tab === t.id ? 'active' : ''} aria-current={tab === t.id ? 'page' : undefined} onClick={() => goTab(t.id)}>
            <TabIcon tab={t} active={tab === t.id} />
            <span>{t.label}</span>
          </button>
        ))}
      </nav>

      <SideMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        tabs={TABS}
        tab={tab}
        onTab={(id) => {
          if (id === 'my') setActiveTripId(null)
          goTab(id)
        }}
        onFavorites={openFavorites}
        onCreateTrip={() => setTripForm({})}
        onRegion={searchRegion}
        favoritesCount={favorites.length}
        upcoming={next && { title: next.title, dday: dDay(next), open: () => openTrip(next.id) }}
        theme={themeMode}
        onTheme={(m) => { setThemeMode(m); notify(m === 'auto' ? '시스템 설정에 맞춰 테마를 바꿔요' : m === 'dark' ? '다크 모드를 켰어요' : '밝은 모드를 켰어요') }}
      />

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
