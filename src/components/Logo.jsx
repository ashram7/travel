/**
 * 로고 03 · 활주로 T 모노그램
 * Travel의 T 세로획 가운데 점선이 활주로, 오른쪽 위 노랑 원은 떠오르는 해.
 * - T: currentColor (헤더에서는 흰색)
 * - 활주로 점선: --logo-cut (놓인 배경색, 기본은 헤더 보라)
 * - 해: --accent
 */
export function LogoMark({ size = 28, className = '' }) {
  return (
    <svg className={`logo-mark ${className}`} width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <circle cx="77" cy="23" r="13" fill="var(--accent, #ffc926)" />
      <rect x="12" y="22" width="64" height="19" rx="6" fill="currentColor" />
      <path d="M34 40h22v44a7 7 0 0 1-7 7h-8a7 7 0 0 1-7-7z" fill="currentColor" />
      <path d="M45 47v37" stroke="var(--logo-cut, #5c1680)" strokeWidth="4" strokeDasharray="7 6" strokeLinecap="round" />
    </svg>
  )
}

export default function Logo({ size = 28 }) {
  return (
    <>
      <LogoMark size={size} />
      <span className="logo-text">여행 플래너</span>
    </>
  )
}
