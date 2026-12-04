import { Clock, Heart, Plus, Ticket } from 'lucide-react'
import AttractionImage from './AttractionImage'
import { won } from '../utils/helpers'

export default function AttractionCard({ attraction: a, isFavorite, onToggleFavorite, onAdd }) {
  return (
    <article className="card attraction-card">
      <div className="card-media">
        <AttractionImage attraction={a} />
        <button
          type="button"
          className={`fav-btn ${isFavorite ? 'active' : ''}`}
          onClick={() => onToggleFavorite(a.id)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `${a.name} 즐겨찾기 해제` : `${a.name} 즐겨찾기 추가`}
        >
          <Heart size={20} strokeWidth={2} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
        <span className="badge region-badge">{a.region}</span>
      </div>
      <div className="card-body">
        <div className="card-title-row">
          <h3>{a.name}</h3>
          <span className="badge soft">{a.category}</span>
        </div>
        <p className="card-desc">{a.desc}</p>
        <div className="tag-row">
          {a.tags.map((t) => (
            <span key={t} className="tag">#{t}</span>
          ))}
        </div>
        <div className="card-meta">
          <span><Ticket size={16} className="ic" aria-hidden="true" /> {a.fee ? won(a.fee) : '무료'}</span>
          <span><Clock size={16} className="ic" aria-hidden="true" /> 약 {a.hours}시간</span>
        </div>
        <button type="button" className="btn btn-primary btn-block" onClick={() => onAdd(a)}>
          <Plus size={18} aria-hidden="true" /> 일정에 추가
        </button>
      </div>
    </article>
  )
}
