import { useRef, useState } from 'react'
import confetti from 'canvas-confetti'

export default function BirthdayCake() {
  const [lit, setLit] = useState([true, true, true, true])
  const [listening, setListening] = useState(false)
  const [msg, setMsg] = useState('')
  const stopRef = useRef(null)
  const allOut = lit.every((l) => !l)

  const celebrate = () => {
    setMsg('Your wish is on its way 🌟')
    confetti({ particleCount: 140, spread: 90, origin: { y: 0.6 }, colors: ['#D63353', '#E8A5B2', '#C59B43', '#FFE1E8'] })
  }

  const blowAll = () => {
    setLit([false, false, false, false])
    celebrate()
  }

  const tapCandle = (i) => {
    const next = lit.map((l, j) => (j === i ? false : l))
    setLit(next)
    if (next.every((l) => !l)) celebrate()
  }

  const startMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const ctx = new (window.AudioContext || window.webkitAudioContext)()
      const analyser = ctx.createAnalyser()
      analyser.fftSize = 256
      ctx.createMediaStreamSource(stream).connect(analyser)
      const data = new Uint8Array(analyser.frequencyBinCount)
      let loud = 0, raf, done = false
      setListening(true)
      setMsg('Make a wish… now blow! 🌬️')
      const stop = () => {
        done = true
        cancelAnimationFrame(raf)
        stream.getTracks().forEach((t) => t.stop())
        ctx.close()
        setListening(false)
      }
      stopRef.current = stop
      const loop = () => {
        if (done) return
        analyser.getByteFrequencyData(data)
        let sum = 0
        for (let i = 0; i < 10; i++) sum += data[i]
        loud = sum / 10 > 65 ? loud + 1 : 0
        if (loud > 15) { stop(); blowAll(); return }
        raf = requestAnimationFrame(loop)
      }
      loop()
    } catch {
      setMsg('No mic? No worries — just tap the candles 🕯️')
    }
  }

  const relight = () => { setLit([true, true, true, true]); setMsg('') }

  return (
    <section className="card-section no-kiss">
      <h2>Make a wish</h2>
      <svg viewBox="0 0 240 220" className="cake" role="img" aria-label="Birthday cake">
        <ellipse cx="120" cy="205" rx="100" ry="10" fill="#E8A5B2" opacity=".4" />
        <rect x="30" y="130" width="180" height="70" rx="18" fill="#FFE1E8" stroke="#2B2623" strokeWidth="3" />
        <rect x="50" y="90" width="140" height="50" rx="16" fill="#FFF6EE" stroke="#2B2623" strokeWidth="3" />
        <path d="M30 148 q15 18 30 0 t30 0 t30 0 t30 0 t30 0 t30 0" fill="#E8A5B2" stroke="#2B2623" strokeWidth="3" />
        <circle cx="75" cy="170" r="5" fill="#D63353" /><circle cx="120" cy="178" r="5" fill="#C59B43" /><circle cx="165" cy="170" r="5" fill="#D63353" />
        {[75, 105, 135, 165].map((x, i) => (
          <g key={x} onClick={() => tapCandle(i)} style={{ cursor: 'pointer' }}>
            <rect x={x - 5} y="58" width="10" height="34" rx="4" fill={i % 2 ? '#C59B43' : '#D63353'} stroke="#2B2623" strokeWidth="2.5" />
            {lit[i] ? (
              <path className="flame" d={`M${x} 34 q-9 12 0 22 q9 -10 0 -22z`} fill="#FFB547" stroke="#2B2623" strokeWidth="2" />
            ) : (
              <path className="smoke" d={`M${x} 50 q-6 -8 0 -16 q6 -8 0 -16`} fill="none" stroke="#9a8f8a" strokeWidth="3" strokeLinecap="round" />
            )}
          </g>
        ))}
        <circle cx="105" cy="115" r="2.5" fill="#2B2623" /><circle cx="135" cy="115" r="2.5" fill="#2B2623" />
        <path d="M113 120 q7 7 14 0" fill="none" stroke="#2B2623" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="96" cy="122" r="5" fill="#E8A5B2" /><circle cx="144" cy="122" r="5" fill="#E8A5B2" />
      </svg>
      <p className="hand">{msg || 'Tap the candles, or use your breath ✨'}</p>
      {allOut ? (
        <button className="btn" onClick={relight}>Light them again 🕯️</button>
      ) : (
        <button className="btn" onClick={listening ? () => stopRef.current?.() : startMic}>
          {listening ? 'Stop listening' : 'Make a wish & blow'}
        </button>
      )}
    </section>
  )
}
