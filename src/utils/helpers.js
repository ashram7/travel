import { EXPENSE_CATEGORIES } from '../data/attractions'

export const uid = () =>
  (globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`)

export const won = (n) => `${Math.round(Number(n) || 0).toLocaleString('ko-KR')}원`

// 'YYYY-MM-DD' 문자열을 로컬 날짜로 파싱 (UTC 오프셋 문제 방지)
export function parseDate(str) {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function toDateStr(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function addDays(str, n) {
  const d = parseDate(str)
  d.setDate(d.getDate() + n)
  return toDateStr(d)
}

export const MAX_DAYS = 30

export function dayCount(start, end) {
  const diff = Math.round((parseDate(end) - parseDate(start)) / 86400000) + 1
  return Math.min(Math.max(diff, 1), MAX_DAYS)
}

const WEEK = ['일', '월', '화', '수', '목', '금', '토']
export function formatDay(str) {
  const d = parseDate(str)
  return `${d.getMonth() + 1}/${d.getDate()} (${WEEK[d.getDay()]})`
}

export function formatRange(start, end) {
  const s = parseDate(start)
  const e = parseDate(end)
  const sameYear = s.getFullYear() === e.getFullYear()
  const fmt = (d, withYear) => `${withYear ? `${d.getFullYear()}.` : ''}${d.getMonth() + 1}.${d.getDate()}`
  return `${fmt(s, true)} ~ ${fmt(e, !sameYear)}`
}

// 날짜 범위가 바뀌었을 때 일정 배열 길이를 맞춤. 줄어든 날의 일정은 마지막 날로 옮김
export function resizeDays(days, count) {
  const next = days.slice(0, count).map((d) => [...d])
  while (next.length < count) next.push([])
  const overflow = days.slice(count).flat()
  if (overflow.length) next[count - 1].push(...overflow)
  return next
}

export function calcBudget(trip) {
  const scheduleTotal = trip.days.flat().reduce((s, i) => s + (Number(i.cost) || 0), 0)
  const byCategory = [
    { id: 'activity', label: '입장료·활동', emoji: '🎟️', color: '#0f766e', amount: scheduleTotal },
    ...EXPENSE_CATEGORIES.map((c) => ({
      ...c,
      amount: trip.expenses
        .filter((e) => e.category === c.id)
        .reduce((s, e) => s + (Number(e.amount) || 0), 0),
    })),
  ]
  const total = byCategory.reduce((s, c) => s + c.amount, 0)
  const people = Math.max(1, Number(trip.people) || 1)
  return {
    byCategory,
    total,
    perPerson: total / people,
    perDay: total / trip.days.length,
    remaining: trip.budget ? trip.budget - total : null,
  }
}
