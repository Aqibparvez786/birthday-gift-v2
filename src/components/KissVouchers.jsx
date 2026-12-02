import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { vouchers } from '../data/content.js'

function Voucher({ text }) {
  const ref = useRef(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const c = ref.current
    const dpr = window.devicePixelRatio || 1
    const { width, height } = c.getBoundingClientRect()
    c.width = width * dpr
    c.height = height * dpr
    const ctx = c.getContext('2d')
    ctx.scale(dpr, dpr)
    const g = ctx.createLinearGradient(0, 0, width, height)
    g.addColorStop(0, '#E8A5B2'); g.addColorStop(0.5, '#F6D58A'); g.addColorStop(1, '#C59B43')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, width, height)
    ctx.fillStyle = '#2B2623'
    ctx.font = '700 22px Caveat, cursive'
    ctx.textAlign = 'center'
    ctx.fillText('Scratch here for a birthday surprise 💋', width / 2, height / 2 + 6)
  }, [])

  const scratch = (e) => {
    if (e.buttons === 0 && e.pointerType === 'mouse') return
    const c = ref.current
    const r = c.getBoundingClientRect()
    const ctx = c.getContext('2d')
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(e.clientX - r.left, e.clientY - r.top, 22, 0, Math.PI * 2)
    ctx.fill()
    check()
  }

  const check = () => {
    if (done) return
    const c = ref.current
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data
    let clear = 0, total = 0
    for (let p = 3; p < d.length; p += 64) { total++; if (d[p] === 0) clear++ }
    if (clear / total > 0.55) {
      setDone(true)
      window.dispatchEvent(new Event('kiss-burst'))
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 }, colors: ['#D63353', '#E8A5B2'] })
    }
  }

  return (
    <div className="voucher">
      <div className="reward hand">{text}</div>
      <canvas ref={ref} className={done ? 'gone' : ''} onPointerMove={scratch} onPointerDown={scratch} />
    </div>
  )
}

export default function KissVouchers() {
  return (
    <section className="card-section no-kiss">
      <h2>Kiss vouchers</h2>
      <p className="hand">scratch to reveal ✨</p>
      {vouchers.map((v) => <Voucher key={v} text={v} />)}
    </section>
  )
}
