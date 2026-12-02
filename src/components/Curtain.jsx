import { useState } from 'react'

export default function Curtain({ onOpen }) {
  const [leaving, setLeaving] = useState(false)
  const go = () => {
    setLeaving(true)
    setTimeout(onOpen, 650)
  }
  return (
    <button className={`curtain ${leaving ? 'leaving' : ''}`} onClick={go} aria-label="Open your birthday gift">
      <div className="envelope">
        <div className="env-flap" />
        <div className="env-seal">💋</div>
        <div className="env-card hand">for you ♡</div>
      </div>
      <p className="hand big">Tap to open your birthday gift 💌</p>
    </button>
  )
}
