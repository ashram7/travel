import { CalendarDays, Luggage, MapPin, Plus, Users } from 'lucide-react'
import { calcBudget, formatRange, won } from '../utils/helpers'

export default function TripList({ trips, onOpen, onCreate }) {
  const sorted = [...trips].sort((a, b) => a.startDate.localeCompare(b.startDate))
  return (
    <section>
      <div className="section-head">
        <div>
          <h2>내 여행 일정</h2>
          <p className="muted">{trips.length}개의 여행</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onCreate}><Plus size={18} aria-hidden="true" /> 새 여행</button>
      </div>

      {trips.length === 0 ? (
        <div className="empty">
          <div className="empty-icon"><Luggage size={44} strokeWidth={1.5} aria-hidden="true" /></div>
          <p>아직 계획한 여행이 없어요.</p>
          <p className="muted">새 여행을 만들고 관광지를 날짜별로 담아보세요.</p>
          <button type="button" className="btn btn-primary" onClick={onCreate}><Plus size={18} aria-hidden="true" /> 첫 여행 만들기</button>
        </div>
      ) : (
        <div className="trip-grid">
          {sorted.map((t) => {
            const { total } = calcBudget(t)
            const count = t.days.flat().length
            const n = t.days.length
            return (
              <button key={t.id} type="button" className="card trip-card" onClick={() => onOpen(t.id)}>
                <div className="trip-card-top">
                  <span className="badge">{t.region}</span>
                  <span className="muted">{n > 1 ? `${n - 1}박 ${n}일` : '당일'}</span>
                </div>
                <h3>{t.title}</h3>
                <p className="muted icon-line"><CalendarDays size={15} aria-hidden="true" /> {formatRange(t.startDate, t.endDate)} <Users size={15} aria-hidden="true" /> {t.people}명</p>
                <div className="trip-card-stats">
                  <span className="icon-line"><MapPin size={15} className="ic" aria-hidden="true" /> 장소 {count}곳</span>
                  <strong>{won(total)}</strong>
                </div>
              </button>
            )
          })}
        </div>
      )}
    </section>
  )
}
