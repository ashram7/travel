import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { useWikiImage } from '../hooks/useWikiImage'
import { CATEGORY_ICON } from './icons'

export default function AttractionImage({ attraction, className = '' }) {
  const src = useWikiImage(attraction?.wiki)
  const [broken, setBroken] = useState(false)

  if (src === null) return <div className={`img-box skeleton ${className}`} />
  if (!src || broken) {
    const Icon = CATEGORY_ICON[attraction?.category] ?? MapPin
    return (
      <div className={`img-box img-fallback ${className}`} data-cat={attraction?.category}>
        <Icon className="fallback-icon" strokeWidth={1.75} aria-hidden="true" />
      </div>
    )
  }
  return (
    <div className={`img-box ${className}`}>
      <img src={src} alt={attraction.name} loading="lazy" onError={() => setBroken(true)} />
    </div>
  )
}
