import { useState } from 'react'
import { milestones } from '../data/content.js'

export default function TimelineLetters() {
  const [open, setOpen] = useState(null)
  const idx = milestones.findIndex((m) => m.id === open)
  const cur = milestones[idx]

  return (
    <section className="card-section">
      <h2>Letters for you</h2>
      <p className="hand">open them in order, my love</p>
      <ol className="timeline">
        {milestones.map((m, i) => (
          <li key={m.id} className={i % 2 ? 'right' : 'left'}>
            <button className="env-card-btn no-kiss" onClick={() => setOpen(m.id)} aria-label={`Open letter: ${m.title}`}>
              <div className="polaroid" style={{ '--tilt': i % 2 ? '1.5deg' : '-2deg' }}>
                <div className="photo">
                  <img src={m.photo} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.display = 'none')} />
                  <span className="photo-ph">📷</span>
                </div>
                <div className="cap hand">{m.title}</div>
                <span className="seal">💌</span>
              </div>
              <small>{m.date} · {m.location}</small>
              <em>{m.preview}</em>
            </button>
          </li>
        ))}
      </ol>

      {cur && (
        <div className="overlay no-kiss" onClick={() => setOpen(null)}>
          <article className="letter" onClick={(e) => e.stopPropagation()}>
            <button className="x" onClick={() => setOpen(null)} aria-label="Close">✕</button>
            <h3>{cur.title}</h3>
            <small>{cur.date} · {cur.location}</small>
            <p className="hand letter-body">{cur.letterBody}</p>
            {milestones[idx + 1] ? (
              <button className="btn" onClick={() => setOpen(milestones[idx + 1].id)}>Next letter →</button>
            ) : (
              <button className="btn" onClick={() => setOpen(null)}>Close with a kiss 💋</button>
            )}
          </article>
        </div>
      )}
    </section>
  )
}
