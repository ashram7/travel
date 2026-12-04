import { useState } from 'react'
import { ArrowLeft, ArrowUpDown, CalendarDays, ChevronDown, ChevronUp, NotebookPen, Pencil, Plus, Users, Wallet, X } from 'lucide-react'
import AttractionImage from './AttractionImage'
import AttractionPicker from './AttractionPicker'
import ItemModal from './ItemModal'
import BudgetPanel from './BudgetPanel'
import { ATTRACTION_MAP } from '../data/attractions'
import { addDays, calcBudget, formatDay, formatRange, uid, won } from '../utils/helpers'

export function makeItemFromAttraction(a, people, time = '') {
  return { id: uid(), attractionId: a.id, title: a.name, time, cost: a.fee * people, memo: '' }
}

export default function TripDetail({ trip, favorites, onUpdate, onEdit, onDelete, onBack, notify }) {
  const [view, setView] = useState('schedule')
  const [picker, setPicker] = useState(null) // dayIndex
  const [editing, setEditing] = useState(null) // { dayIndex, itemId | null }
  const { total } = calcBudget(trip)

  const setDays = (fn) => {
    const days = trip.days.map((d) => [...d])
    fn(days)
    onUpdate({ ...trip, days })
  }

  const move = (d, i, dir) =>
    setDays((days) => {
      const j = i + dir
      if (j < 0 || j >= days[d].length) return
      ;[days[d][i], days[d][j]] = [days[d][j], days[d][i]]
    })

  const sortByTime = (d) =>
    setDays((days) => {
      days[d].sort((a, b) => (a.time || '99:99').localeCompare(b.time || '99:99'))
    })

  const removeItem = (d, id) => setDays((days) => { days[d] = days[d].filter((x) => x.id !== id) })

  const saveItem = (item, targetDay) => {
    const { dayIndex, itemId } = editing
    setDays((days) => {
      if (itemId) {
        days[dayIndex] = days[dayIndex].filter((x) => x.id !== itemId)
        if (targetDay === dayIndex) {
          const idx = trip.days[dayIndex].findIndex((x) => x.id === itemId)
          days[dayIndex].splice(idx, 0, item)
          return
        }
        days[targetDay].push(item)
      } else {
        days[targetDay].push({ ...item, id: uid(), attractionId: null })
      }
    })
    setEditing(null)
  }

  const editingItem = editing?.itemId ? trip.days[editing.dayIndex].find((x) => x.id === editing.itemId) : null
  const n = trip.days.length

  return (
    <section className="trip-detail">
      <div className="detail-head">
        <button type="button" className="btn btn-ghost" onClick={onBack}><ArrowLeft size={18} aria-hidden="true" /> 목록</button>
        <div className="detail-actions">
          <button type="button" className="btn btn-sm" onClick={onEdit}><Pencil size={15} aria-hidden="true" /> 수정</button>
          <button type="button" className="btn btn-sm btn-danger" onClick={onDelete}>삭제</button>
        </div>
      </div>

      <div className="detail-hero">
        <span className="badge">{trip.region}</span>
        <h2>{trip.title}</h2>
        <p className="muted icon-line">
          <CalendarDays size={16} aria-hidden="true" /> {formatRange(trip.startDate, trip.endDate)} ({n > 1 ? `${n - 1}박 ${n}일` : '당일'}) <Users size={16} aria-hidden="true" /> {trip.people}명 <Wallet size={16} aria-hidden="true" /> {won(total)}
        </p>
      </div>

      <div className="segmented" role="tablist">
        <button type="button" role="tab" aria-selected={view === 'schedule'} className={view === 'schedule' ? 'active' : ''} onClick={() => setView('schedule')}><CalendarDays size={17} aria-hidden="true" /> 일정</button>
        <button type="button" role="tab" aria-selected={view === 'budget'} className={view === 'budget' ? 'active' : ''} onClick={() => setView('budget')}><Wallet size={17} aria-hidden="true" /> 경비</button>
      </div>

      {view === 'budget' ? (
        <BudgetPanel trip={trip} onUpdate={onUpdate} />
      ) : (
        <div className="days">
          {trip.days.map((items, d) => {
            const dayCost = items.reduce((s, x) => s + (Number(x.cost) || 0), 0)
            return (
              <div key={d} className="card day-card">
                <div className="day-head">
                  <div>
                    <h3>Day {d + 1}</h3>
                    <span className="muted">{formatDay(addDays(trip.startDate, d))}</span>
                  </div>
                  <div className="day-head-right">
                    {dayCost > 0 && <span className="muted small-text">{won(dayCost)}</span>}
                    {items.length > 1 && (
                      <button type="button" className="btn btn-sm btn-ghost" onClick={() => sortByTime(d)}><ArrowUpDown size={15} aria-hidden="true" /> 시간순</button>
                    )}
                  </div>
                </div>

                {items.length === 0 ? (
                  <p className="muted day-empty">아직 일정이 없어요.</p>
                ) : (
                  <ol className="timeline">
                    {items.map((item, i) => {
                      const a = item.attractionId ? ATTRACTION_MAP[item.attractionId] : null
                      return (
                        <li key={item.id} className="timeline-item">
                          <button type="button" className="timeline-main" onClick={() => setEditing({ dayIndex: d, itemId: item.id })}>
                            {a ? <AttractionImage attraction={a} className="thumb" /> : <div className="img-box thumb img-fallback"><NotebookPen className="fallback-icon" strokeWidth={1.75} aria-hidden="true" /></div>}
                            <div className="timeline-info">
                              <span className="time">{item.time || '시간 미정'}</span>
                              <strong>{item.title}</strong>
                              {item.memo && <span className="memo">{item.memo}</span>}
                              {item.cost > 0 && <span className="cost">{won(item.cost)}</span>}
                            </div>
                          </button>
                          <div className="timeline-tools">
                            <button type="button" className="icon-btn small" disabled={i === 0} onClick={() => move(d, i, -1)} aria-label={`${item.title} 위로`}><ChevronUp size={18} /></button>
                            <button type="button" className="icon-btn small" disabled={i === items.length - 1} onClick={() => move(d, i, 1)} aria-label={`${item.title} 아래로`}><ChevronDown size={18} /></button>
                            <button type="button" className="icon-btn small" onClick={() => { removeItem(d, item.id); notify(`'${item.title}' 삭제됨`) }} aria-label={`${item.title} 삭제`}><X size={16} /></button>
                          </div>
                        </li>
                      )
                    })}
                  </ol>
                )}

                <div className="day-add">
                  <button type="button" className="btn btn-sm btn-primary" onClick={() => setPicker(d)}><Plus size={16} aria-hidden="true" /> 관광지</button>
                  <button type="button" className="btn btn-sm" onClick={() => setEditing({ dayIndex: d, itemId: null })}><Plus size={16} aria-hidden="true" /> 직접 입력</button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {picker !== null && (
        <AttractionPicker
          trip={trip}
          dayIndex={picker}
          favorites={favorites}
          onPick={(a) => {
            setDays((days) => { days[picker].push(makeItemFromAttraction(a, trip.people)) })
            notify(`Day ${picker + 1}에 '${a.name}' 추가됨`)
          }}
          onClose={() => setPicker(null)}
        />
      )}

      {editing && (
        <ItemModal
          item={editingItem}
          trip={trip}
          dayIndex={editing.dayIndex}
          onSave={saveItem}
          onDelete={() => { removeItem(editing.dayIndex, editing.itemId); setEditing(null) }}
          onClose={() => setEditing(null)}
        />
      )}
    </section>
  )
}
