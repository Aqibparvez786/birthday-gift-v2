import { useEffect, useRef, useState } from 'react'
import { songs } from '../data/content.js'

export default function VinylPlayer() {
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(false)
  const audio = useRef(null)
  const song = songs[i]

  useEffect(() => {
    const a = audio.current
    if (!a) return
    if (playing) a.play().catch(() => setPlaying(false))
    else a.pause()
  }, [playing, i])

  const pick = (n) => setI((n + songs.length) % songs.length)

  return (
    <section className="card-section no-kiss">
      <h2>Songs that remind me of you</h2>
      <div className="player">
        <div className="deck">
          <div className={`vinyl ${playing ? 'spinning' : ''}`}>
            <div className="label">
              <img src={song.cover} alt="" onError={(e) => (e.currentTarget.style.display = 'none')} />
              <span>♡</span>
            </div>
          </div>
          <svg className={`arm ${playing ? 'on' : ''}`} viewBox="0 0 100 140" aria-hidden="true">
            <circle cx="85" cy="15" r="11" fill="#C59B43" stroke="#2B2623" strokeWidth="3" />
            <path d="M85 15 L60 100 L50 118" fill="none" stroke="#2B2623" strokeWidth="6" strokeLinecap="round" />
            <rect x="40" y="114" width="16" height="22" rx="4" fill="#D63353" stroke="#2B2623" strokeWidth="3" transform="rotate(20 48 125)" />
          </svg>
        </div>
        <h3>{song.title}</h3>
        <small>{song.artist}</small>
        <div className="controls">
          <button onClick={() => pick(i - 1)} aria-label="Previous">⏮</button>
          <button className="play" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? '⏸' : '▶'}
          </button>
          <button onClick={() => pick(i + 1)} aria-label="Next">⏭</button>
        </div>
        <audio ref={audio} src={song.src} onEnded={() => pick(i + 1)} preload="none" />
        <div className="liner hand">{song.memoryNote}</div>
      </div>
    </section>
  )
}
