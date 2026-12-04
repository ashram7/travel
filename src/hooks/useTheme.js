import { useEffect, useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

export const THEME_KEY = 'travel-planner:theme'
const THEME_COLOR = { light: '#5c1680', dark: '#3a1152' }
const query = () => window.matchMedia('(prefers-color-scheme: dark)')

/** 화면 테마: 'light' | 'dark' | 'auto'(시스템 설정을 따름) */
export function useTheme() {
  const [mode, setMode] = useLocalStorage(THEME_KEY, 'auto')
  const [systemDark, setSystemDark] = useState(() => query().matches)

  useEffect(() => {
    const mq = query()
    const onChange = (e) => setSystemDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const resolved = mode === 'auto' ? (systemDark ? 'dark' : 'light') : mode

  useEffect(() => {
    document.documentElement.dataset.theme = resolved
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[resolved])
  }, [resolved])

  return { mode, setMode, resolved }
}
