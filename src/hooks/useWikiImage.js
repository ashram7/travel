import { useEffect, useState } from 'react'

// 한국어 위키백과에서 관광지 대표 이미지를 가져옴
// - 여러 카드의 요청을 모아 한 번에(최대 50개) 조회해 API 요청 수를 최소화
// - 결과는 LocalStorage에 캐시 (7일)
const CACHE_KEY = 'travel-planner:image-cache:v2'
const TTL = 7 * 24 * 60 * 60 * 1000
const API = 'https://ko.wikipedia.org/w/api.php'

let cache = {}
try {
  const saved = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}')
  if (saved.time && Date.now() - saved.time < TTL) cache = saved.data || {}
} catch {
  cache = {}
}

function persist() {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data: cache }))
  } catch {
    /* ignore */
  }
}

const listeners = new Map() // title -> Set<callback>
const queue = new Set()
const inFlight = new Set()
let timer = null

function resolveTitle(title, src) {
  listeners.get(title)?.forEach((cb) => cb(src))
  listeners.delete(title)
}

async function fetchBatch(titles) {
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    formatversion: '2',
    prop: 'pageimages',
    piprop: 'thumbnail',
    pithumbsize: '640',
    redirects: '1',
    origin: '*',
    titles: titles.join('|'),
  })
  try {
    const res = await fetch(`${API}?${params}`)
    if (!res.ok) throw new Error(String(res.status))
    const { query = {} } = await res.json()
    const normalized = Object.fromEntries((query.normalized || []).map((n) => [n.from, n.to]))
    const redirects = Object.fromEntries((query.redirects || []).map((r) => [r.from, r.to]))
    const pages = Object.fromEntries((query.pages || []).map((p) => [p.title, p]))
    for (const t of titles) {
      const n = normalized[t] || t
      const page = pages[redirects[n] || n]
      cache[t] = page?.thumbnail?.source || '' // 이미지가 없는 문서는 ''로 캐시
      resolveTitle(t, cache[t])
    }
    persist()
  } catch {
    // 네트워크 오류: 캐시하지 않고 대체 이미지 표시 (다음 방문 때 재시도)
    titles.forEach((t) => resolveTitle(t, ''))
  } finally {
    titles.forEach((t) => inFlight.delete(t))
  }
}

function flush() {
  timer = null
  const titles = [...queue]
  queue.clear()
  for (let i = 0; i < titles.length; i += 50) fetchBatch(titles.slice(i, i + 50))
}

function request(title, cb) {
  if (!listeners.has(title)) listeners.set(title, new Set())
  listeners.get(title).add(cb)
  if (!inFlight.has(title)) {
    inFlight.add(title)
    queue.add(title)
    if (!timer) timer = setTimeout(flush, 30)
  }
  return () => listeners.get(title)?.delete(cb)
}

/** 이미지 캐시 비우기 (설정 화면) */
export function clearImageCache() {
  cache = {}
  try {
    localStorage.removeItem(CACHE_KEY)
  } catch {
    /* ignore */
  }
}

/** @returns {string|null} null = 로딩 중, '' = 이미지 없음 */
export function useWikiImage(title) {
  const [src, setSrc] = useState(() => (title && title in cache ? cache[title] : null))

  useEffect(() => {
    if (!title) return setSrc('')
    if (title in cache) return setSrc(cache[title])
    setSrc(null)
    return request(title, setSrc)
  }, [title])

  return src
}
