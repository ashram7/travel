import { useRef } from 'react'
import { Database, Download, ImageOff, Info, Palette, RotateCcw, Upload } from 'lucide-react'
import { DuoIcon } from './icons'
import { THEME_OPTIONS } from './SideMenu'
import { ATTRACTION_MAP } from '../data/attractions'
import { clearImageCache } from '../hooks/useWikiImage'
import { toDateStr } from '../utils/helpers'
import pkg from '../../package.json'

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

function isValidTrip(t) {
  return (
    t && typeof t === 'object' && typeof t.id === 'string' && typeof t.title === 'string' &&
    DATE_RE.test(t.startDate) && DATE_RE.test(t.endDate) && t.startDate <= t.endDate &&
    Array.isArray(t.days) && t.days.length > 0 && t.days.every(Array.isArray) &&
    Array.isArray(t.expenses)
  )
}

function storageSize() {
  let bytes = 0
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i)
      if (k.startsWith('travel-planner:')) bytes += (k.length + (localStorage.getItem(k)?.length ?? 0)) * 2
    }
  } catch {
    /* ignore */
  }
  return bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KB`
}

export default function SettingsView({ trips, favorites, onImport, onReset, notify, themeMode, theme, onThemeMode }) {
  const fileRef = useRef(null)
  const places = trips.reduce((s, t) => s + t.days.flat().length, 0)

  const exportData = () => {
    const data = { app: 'travel-planner', version: pkg.version, exportedAt: new Date().toISOString(), trips, favorites }
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `travel-planner-backup-${toDateStr(new Date())}.json`
    a.click()
    URL.revokeObjectURL(url)
    notify('백업 파일을 저장했어요')
  }

  const importData = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    try {
      const data = JSON.parse(await file.text())
      if (!Array.isArray(data?.trips)) throw new Error('형식 오류')
      const validTrips = data.trips.filter(isValidTrip)
      const validFavs = Array.isArray(data.favorites) ? data.favorites.filter((id) => ATTRACTION_MAP[id]) : []
      const skipped = data.trips.length - validTrips.length
      const msg = `여행 ${validTrips.length}개, 즐겨찾기 ${validFavs.length}곳을 불러올까요?\n지금 저장된 데이터는 덮어씌워집니다.${skipped ? `\n(형식이 맞지 않는 여행 ${skipped}개는 제외)` : ''}`
      if (!window.confirm(msg)) return
      onImport({ trips: validTrips, favorites: validFavs })
      notify('백업 데이터를 불러왔어요')
    } catch {
      notify('올바른 백업 파일이 아니에요')
    }
  }

  const clearImages = () => {
    clearImageCache()
    notify('이미지 캐시를 비웠어요. 다음 방문 때 새로 불러옵니다')
  }

  const reset = () => {
    if (!window.confirm('모든 여행 일정, 경비, 즐겨찾기를 삭제할까요?\n이 작업은 되돌릴 수 없어요.')) return
    onReset()
    notify('모든 데이터를 초기화했어요')
  }

  return (
    <section className="settings">
      <div className="section-head">
        <div>
          <h2>설정</h2>
          <p className="muted">데이터는 이 브라우저(LocalStorage)에만 저장돼요.</p>
        </div>
      </div>

      <div className="card settings-group">
        <h3 className="group-title" id="theme-title"><Palette size={18} className="ic" aria-hidden="true" /> 화면 테마</h3>
        <div className="theme-switch" role="radiogroup" aria-labelledby="theme-title">
          {THEME_OPTIONS.map((o) => {
            const Icon = o.icon
            return (
              <button
                key={o.id}
                type="button"
                role="radio"
                aria-checked={themeMode === o.id}
                className={themeMode === o.id ? 'active' : ''}
                onClick={() => onThemeMode(o.id)}
              >
                <span className={`theme-preview ${o.id}`} aria-hidden="true"><Icon size={20} /></span>
                {o.label}
              </button>
            )
          })}
        </div>
        <p className="hint">
          {themeMode === 'auto'
            ? `기기 설정을 따라 자동으로 바뀌어요. 지금은 ${theme === 'dark' ? '다크' : '밝은'} 모드예요.`
            : '선택한 테마가 이 브라우저에 저장돼요.'}
        </p>
      </div>

      <div className="card settings-group">
        <h3 className="group-title"><Database size={18} className="ic" aria-hidden="true" /> 저장된 데이터</h3>
        <div className="data-stats">
          <div><strong>{trips.length}</strong><span>여행</span></div>
          <div><strong>{places}</strong><span>일정 장소</span></div>
          <div><strong>{favorites.length}</strong><span>즐겨찾기</span></div>
        </div>
        <p className="hint">사용 중인 저장 공간: {storageSize()}</p>
      </div>

      <div className="card settings-group">
        <h3 className="group-title">백업</h3>
        <button type="button" className="setting-row" onClick={exportData}>
          <DuoIcon icon={Download} size={24} />
          <span><strong>데이터 내보내기</strong><small>여행과 즐겨찾기를 JSON 파일로 저장</small></span>
        </button>
        <button type="button" className="setting-row" onClick={() => fileRef.current?.click()}>
          <DuoIcon icon={Upload} size={24} />
          <span><strong>데이터 가져오기</strong><small>백업 JSON 파일에서 복원 (현재 데이터를 덮어씀)</small></span>
        </button>
        <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={importData} />
      </div>

      <div className="card settings-group">
        <h3 className="group-title">관리</h3>
        <button type="button" className="setting-row" onClick={clearImages}>
          <DuoIcon icon={ImageOff} size={24} />
          <span><strong>이미지 캐시 삭제</strong><small>관광지 사진 주소를 다시 불러옵니다</small></span>
        </button>
        <button type="button" className="setting-row danger" onClick={reset}>
          <span className="danger-icon"><RotateCcw size={22} aria-hidden="true" /></span>
          <span><strong>전체 데이터 초기화</strong><small>여행, 경비, 즐겨찾기를 모두 삭제</small></span>
        </button>
      </div>

      <div className="card settings-group">
        <h3 className="group-title"><Info size={18} className="ic" aria-hidden="true" /> 앱 정보</h3>
        <dl className="info-list">
          <div><dt>버전</dt><dd>v{pkg.version}</dd></div>
          <div><dt>관광지 사진</dt><dd>한국어 위키백과</dd></div>
          <div><dt>입장료</dt><dd>참고용 예상 금액</dd></div>
        </dl>
      </div>
    </section>
  )
}
