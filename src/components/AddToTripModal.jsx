import { useState } from 'react'
import { Plus, TriangleAlert } from 'lucide-react'
import Modal from './Modal'
import AttractionImage from './AttractionImage'
import { addDays, formatDay, formatRange, won } from '../utils/helpers'

export default function AddToTripModal({ attraction, trips, onAdd, onCreateTrip, onClose }) {
  const sorted = [...trips].sort((a, b) => {
    // 관광지와 같은 지역의 여행을 먼저
    const ra = a.region === attraction.region ? 0 : 1
    const rb = b.region === attraction.region ? 0 : 1
    return ra - rb || b.updatedAt - a.updatedAt
  })
  const [tripId, setTripId] = useState(sorted[0]?.id ?? null)
  const [dayIndex, setDayIndex] = useState(0)
  const [time, setTime] = useState('')
  const trip = trips.find((t) => t.id === tripId)

  const footer = trip ? (
    <>
      <button type="button" className="btn" onClick={onClose}>취소</button>
      <button type="button" className="btn btn-primary" onClick={() => onAdd(trip.id, dayIndex, time)}>
        Day {dayIndex + 1}에 추가
      </button>
    </>
  ) : null

  return (
    <Modal title="일정에 추가" onClose={onClose} footer={footer}>
      <div className="add-summary">
        <AttractionImage attraction={attraction} className="thumb" />
        <div>
          <strong>{attraction.name}</strong>
          <p className="muted">{attraction.region} · {attraction.fee ? `1인 ${won(attraction.fee)}` : '무료'}</p>
        </div>
      </div>

      {trips.length === 0 ? (
        <div className="empty small">
          <p>아직 만든 여행이 없어요.</p>
          <button type="button" className="btn btn-primary" onClick={onCreateTrip}><Plus size={18} aria-hidden="true" /> 새 여행 만들기</button>
        </div>
      ) : (
        <>
          <h4 className="section-label">여행 선택</h4>
          <div className="option-list">
            {sorted.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`option ${t.id === tripId ? 'active' : ''}`}
                onClick={() => { setTripId(t.id); setDayIndex(0) }}
              >
                <strong>{t.title}</strong>
                <span className="muted">{t.region} · {formatRange(t.startDate, t.endDate)}</span>
              </button>
            ))}
            <button type="button" className="option option-new" onClick={onCreateTrip}><Plus size={18} aria-hidden="true" /> 새 여행 만들기</button>
          </div>

          {trip && (
            <>
              <h4 className="section-label">날짜 선택</h4>
              <div className="chip-row wrap">
                {trip.days.map((items, i) => (
                  <button key={i} type="button" className={`chip ${i === dayIndex ? 'active' : ''}`} onClick={() => setDayIndex(i)}>
                    Day {i + 1} · {formatDay(addDays(trip.startDate, i))}
                    {items.length > 0 && <em className="chip-count">{items.length}</em>}
                  </button>
                ))}
              </div>
              <label className="field">
                <span>방문 시간 (선택)</span>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
              </label>
              {trip.region !== attraction.region && trip.region !== '기타' && (
                <p className="hint warn"><TriangleAlert size={16} aria-hidden="true" /> 이 여행의 지역({trip.region})과 관광지 지역({attraction.region})이 달라요.</p>
              )}
            </>
          )}
        </>
      )}
    </Modal>
  )
}
