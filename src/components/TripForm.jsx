import { useState } from 'react'
import Modal from './Modal'
import { REGIONS } from '../data/attractions'
import { addDays, dayCount, MAX_DAYS, toDateStr } from '../utils/helpers'

export default function TripForm({ trip, defaultRegion, onSave, onClose }) {
  const today = toDateStr(new Date())
  const [form, setForm] = useState(() => ({
    title: trip?.title ?? '',
    region: trip?.region ?? (defaultRegion && defaultRegion !== '전체' ? defaultRegion : REGIONS[0]),
    startDate: trip?.startDate ?? today,
    endDate: trip?.endDate ?? addDays(today, 2),
    people: trip?.people ?? 2,
    budget: trip?.budget ?? '',
  }))
  const [error, setError] = useState('')
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.startDate || !form.endDate) return setError('여행 날짜를 선택해 주세요.')
    if (form.endDate < form.startDate) return setError('종료일은 시작일 이후여야 합니다.')
    if (form.endDate > addDays(form.startDate, MAX_DAYS - 1))
      return setError(`여행 기간은 최대 ${MAX_DAYS}일까지 가능합니다.`)
    const people = Math.max(1, parseInt(form.people, 10) || 1)
    onSave({
      ...form,
      title: form.title.trim() || `${form.region} 여행`,
      people,
      budget: form.budget === '' ? '' : Math.max(0, Number(form.budget) || 0),
    })
  }

  const nights = form.startDate && form.endDate && form.endDate >= form.startDate
    ? dayCount(form.startDate, form.endDate)
    : null

  return (
    <Modal
      title={trip ? '여행 정보 수정' : '새 여행 만들기'}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn" onClick={onClose}>취소</button>
          <button type="submit" form="trip-form" className="btn btn-primary">{trip ? '저장' : '만들기'}</button>
        </>
      }
    >
      <form id="trip-form" className="form" onSubmit={submit}>
        <label className="field">
          <span>여행 이름</span>
          <input value={form.title} onChange={set('title')} placeholder={`${form.region} 여행`} maxLength={40} />
        </label>
        <label className="field">
          <span>지역</span>
          <select value={form.region} onChange={set('region')}>
            {REGIONS.map((r) => <option key={r}>{r}</option>)}
            <option value="기타">기타 / 여러 지역</option>
          </select>
        </label>
        <div className="field-row">
          <label className="field">
            <span>시작일</span>
            <input type="date" value={form.startDate} onChange={set('startDate')} required />
          </label>
          <label className="field">
            <span>종료일</span>
            <input type="date" value={form.endDate} min={form.startDate} onChange={set('endDate')} required />
          </label>
        </div>
        {nights && <p className="hint">{nights > 1 ? `${nights - 1}박 ${nights}일` : '당일치기'}</p>}
        <div className="field-row">
          <label className="field">
            <span>인원</span>
            <input type="number" inputMode="numeric" min="1" max="99" value={form.people} onChange={set('people')} />
          </label>
          <label className="field">
            <span>목표 예산 (선택)</span>
            <input type="number" inputMode="numeric" min="0" step="10000" value={form.budget} onChange={set('budget')} placeholder="예: 500000" />
          </label>
        </div>
        {trip && <p className="hint">기간을 줄이면 사라지는 날의 일정은 마지막 날로 옮겨집니다.</p>}
        {error && <p className="error">{error}</p>}
      </form>
    </Modal>
  )
}
