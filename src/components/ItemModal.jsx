import { useState } from 'react'
import Modal from './Modal'
import { addDays, formatDay } from '../utils/helpers'
import { ATTRACTION_MAP } from '../data/attractions'

// 일정 항목 추가(직접 입력) 및 수정
export default function ItemModal({ item, trip, dayIndex, onSave, onDelete, onClose }) {
  const isNew = !item
  const attraction = item?.attractionId ? ATTRACTION_MAP[item.attractionId] : null
  const [form, setForm] = useState({
    title: item?.title ?? '',
    time: item?.time ?? '',
    cost: item?.cost ?? '',
    memo: item?.memo ?? '',
    day: dayIndex,
  })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    onSave(
      {
        ...item,
        title: form.title.trim(),
        time: form.time,
        cost: Math.max(0, Number(form.cost) || 0),
        memo: form.memo.trim(),
      },
      Number(form.day),
    )
  }

  return (
    <Modal
      title={isNew ? '일정 직접 추가' : '일정 수정'}
      onClose={onClose}
      footer={
        <>
          {!isNew && (
            <button type="button" className="btn btn-danger mr-auto" onClick={onDelete}>삭제</button>
          )}
          <button type="button" className="btn" onClick={onClose}>취소</button>
          <button type="submit" form="item-form" className="btn btn-primary">저장</button>
        </>
      }
    >
      <form id="item-form" className="form" onSubmit={submit}>
        <label className="field">
          <span>장소 / 활동</span>
          <input value={form.title} onChange={set('title')} placeholder="예: 숙소 체크인, 점심 - 돼지국밥" required maxLength={60} autoFocus={isNew} />
        </label>
        <div className="field-row">
          <label className="field">
            <span>날짜</span>
            <select value={form.day} onChange={set('day')}>
              {trip.days.map((_, i) => (
                <option key={i} value={i}>Day {i + 1} · {formatDay(addDays(trip.startDate, i))}</option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>시간</span>
            <input type="time" value={form.time} onChange={set('time')} />
          </label>
        </div>
        <label className="field">
          <span>예상 비용 (원, 인원 전체)</span>
          <input type="number" inputMode="numeric" min="0" step="1000" value={form.cost} onChange={set('cost')} placeholder="0" />
          {attraction && attraction.fee > 0 && (
            <small className="hint">
              참고: 1인 {attraction.fee.toLocaleString('ko-KR')}원 × {trip.people}명 ={' '}
              <button type="button" className="link-btn" onClick={() => setForm((f) => ({ ...f, cost: attraction.fee * trip.people }))}>
                {(attraction.fee * trip.people).toLocaleString('ko-KR')}원 적용
              </button>
            </small>
          )}
        </label>
        <label className="field">
          <span>메모</span>
          <textarea rows="3" value={form.memo} onChange={set('memo')} placeholder="예약 번호, 준비물, 교통편 등" maxLength={300} />
        </label>
      </form>
    </Modal>
  )
}
