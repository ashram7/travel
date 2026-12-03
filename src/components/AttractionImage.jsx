import { useState } from 'react'
import { useWikiImage } from '../hooks/useWikiImage'
import { CATEGORY_EMOJI } from '../data/attractions'

export default function AttractionImage({ attraction, className = '' }) {
  const src = useWikiImage(attraction?.wiki)
  const [broken, setBroken] = useState(false)

  if (src === null) return <div className={`img-box skeleton ${className}`} />
  if (!src || broken) {
    return (
      <div className={`img-box img-fallback ${className}`} data-cat={attraction?.category}>
        <span>{CATEGORY_EMOJI[attraction?.category] ?? '📍'}</span>
      </div>
    )
  }
  return (
    <div className={`img-box ${className}`}>
      <img src={src} alt={attraction.name} loading="lazy" onError={() => setBroken(true)} />
    </div>
  )
}
