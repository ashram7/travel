import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { EXPENSE_ICON } from './icons'
import { EXPENSE_CATEGORIES } from '../data/attractions'
import { calcBudget, uid, won } from '../utils/helpers'

export default function BudgetPanel({ trip, onUpdate }) {
  const b = calcBudget(trip)
  const [form, setForm] = useState({ category: 'food', label: '', amount: '' })
  const [editingId, setEditingId] = useState(null)
  const max = Math.max(...b.byCategory.map((c) => c.amount), 1)
  const catOf = (id) => EXPENSE_CATEGORIES.find((c) => c.id === id) ?? EXPENSE_CATEGORIES.at(-1)

  const submit = (e) => {
    e.preventDefault()
    const amount = Math.max(0, Number(form.amount) || 0)
    if (!amount) return
    const label = form.label.trim() || catOf(form.category).label
    const expenses = editingId
      ? trip.expenses.map((x) => (x.id === editingId ? { ...x, ...form, label, amount } : x))
      : [...trip.expenses, { id: uid(), category: form.category, label, amount }]
    onUpdate({ ...trip, expenses })
    setForm({ category: form.category, label: '', amount: '' })
    setEditingId(null)
  }

  const startEdit = (x) => {
    setEditingId(x.id)
    setForm({ category: x.category, label: x.label, amount: x.amount })
  }

  const remove = (id) => {
    onUpdate({ ...trip, expenses: trip.expenses.filter((x) => x.id !== id) })
    if (editingId === id) {
      setEditingId(null)
      setForm({ category: 'food', label: '', amount: '' })
    }
  }

  const pct = trip.budget ? Math.min(100, (b.total / trip.budget) * 100) : 0

  return (
    <div className="budget">
      <div className="stat-grid">
        <div className="stat">
          <span className="muted">총 예상 경비</span>
          <strong className="stat-big">{won(b.total)}</strong>
        </div>
        <div className="stat">
          <span className="muted">1인당 ({trip.people}명)</span>
          <strong>{won(b.perPerson)}</strong>
        </div>
        <div className="stat">
          <span className="muted">하루 평균 ({trip.days.length}일)</span>
          <strong>{won(b.perDay)}</strong>
        </div>
        {trip.budget ? (
          <div className={`stat ${b.remaining < 0 ? 'over' : ''}`}>
            <span className="muted">목표 예산 {won(trip.budget)}</span>
            <strong>{b.remaining < 0 ? `${won(-b.remaining)} 초과` : `${won(b.remaining)} 남음`}</strong>
            <div className="progress" aria-hidden="true"><div style={{ width: `${pct}%` }} /></div>
          </div>
        ) : null}
      </div>

      <div className="card pad">
        <h4 className="section-label">항목별 경비</h4>
        <ul className="bar-list">
          {b.byCategory.map((c) => (
            <li key={c.id}>
              <span className="bar-label"><Ico id={c.id} /> {c.label}</span>
              <div className="bar"><div style={{ width: `${(c.amount / max) * 100}%`, background: c.color }} /></div>
              <span className="bar-value">{won(c.amount)}</span>
            </li>
          ))}
        </ul>
        <p className="hint">입장료·활동 비용은 ‘일정’ 탭의 각 장소 비용 합계예요.</p>
      </div>

      <div className="card pad">
        <h4 className="section-label">{editingId ? '경비 수정' : '경비 추가'}</h4>
        <form className="expense-form" onSubmit={submit}>
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} aria-label="분류">
            {EXPENSE_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
          <input value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} placeholder="내용 (예: KTX 왕복)" aria-label="내용" maxLength={40} />
          <input type="number" inputMode="numeric" min="0" step="1000" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="금액(원)" aria-label="금액" required />
          <div className="expense-actions">
            {editingId && (
              <button type="button" className="btn" onClick={() => { setEditingId(null); setForm({ category: 'food', label: '', amount: '' }) }}>취소</button>
            )}
            <button type="submit" className="btn btn-primary">{editingId ? '수정' : '추가'}</button>
          </div>
        </form>

        {trip.expenses.length === 0 ? (
          <p className="muted small-text">교통, 숙박, 식비 등 예상 경비를 추가해 보세요.</p>
        ) : (
          <ul className="expense-list">
            {trip.expenses.map((x) => {
              const c = catOf(x.category)
              return (
                <li key={x.id} className={editingId === x.id ? 'editing' : ''}>
                  <span className="dot" style={{ background: c.color }} />
                  <span className="expense-label"><Ico id={c.id} /> {x.label}</span>
                  <strong>{won(x.amount)}</strong>
                  <button type="button" className="icon-btn small" onClick={() => startEdit(x)} aria-label={`${x.label} 수정`}><Pencil size={16} /></button>
                  <button type="button" className="icon-btn small" onClick={() => remove(x.id)} aria-label={`${x.label} 삭제`}><Trash2 size={16} /></button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}

function Ico({ id }) {
  const Icon = EXPENSE_ICON[id] ?? EXPENSE_ICON.etc
  return <Icon size={16} className="ic" aria-hidden="true" />
}
