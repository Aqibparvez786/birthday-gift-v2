import { useEffect, useRef, useState } from 'react'
import { kissNotes } from '../data/content.js'

const KEY = 'birthday_kisses'
const rand = (a, b) => a + Math.random() * (b - a)

export default function KissFlood() {
  const [count, setCount] = useState(() => {
    try { return Number(localStorage.getItem(KEY)) || 0 } catch { return 0 }
  })
  const [kisses, setKisses] = useState([])
  const countRef = useRef(count)

  const spawn = (x, y) => {
    const k = {
      id: Date.now() + Math.random(), x, y,
      rot: rand(-25, 25),
      text: kissNotes[Math.floor(Math.random() * kissNotes.length)],
    }
    setKisses((prev) => [...prev.slice(-40), k])
    setTimeout(() => setKisses((prev) => prev.filter((p) => p.id !== k.id)), 1200)
    countRef.current += 1
    setCount(countRef.current)
    try { localStorage.setItem(KEY, String(countRef.current)) } catch {}
  }

  const burst = (n = 25) => {
    for (let i = 0; i < n; i++) {
      setTimeout(() => spawn(rand(20, window.innerWidth - 20), rand(80, window.innerHeight - 40)), (i * 1000) / n)
    }
  }

  useEffect(() => {
    const onDown = (e) => {
      if (e.target.closest && e.target.closest('.no-kiss')) return
      spawn(e.clientX, e.clientY)
    }
    const onBurst = () => burst(12)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('kiss-burst', onBurst)
    return () => {
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('kiss-burst', onBurst)
    }
  }, [])

  return (
    <>
      <div className="hud no-kiss">
        <span>💋 {count}</span>
        <button onClick={() => burst(100)}>100 kisses!</button>
      </div>
      {kisses.map((k) => (
        <span key={k.id} className="kiss" style={{ left: k.x, top: k.y, '--r': `${k.rot}deg` }}>
          {k.text.length <= 2 ? k.text : <b>{k.text}</b>}
        </span>
      ))}
    </>
  )
}
