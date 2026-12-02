import { useState } from 'react'
import Curtain from './components/Curtain.jsx'
import KissFlood from './components/KissFlood.jsx'
import BirthdayCake from './components/BirthdayCake.jsx'
import TimelineLetters from './components/TimelineLetters.jsx'
import VinylPlayer from './components/VinylPlayer.jsx'
import KissVouchers from './components/KissVouchers.jsx'
import { herName, heroNote } from './data/content.js'
import BucketListDrawer from './components/BucketListDrawer.jsx'

export default function App() {
  const [open, setOpen] = useState(false)
  return (
    <>
      {!open && <Curtain onOpen={() => setOpen(true)} />}
      {open && (
        <main className="page">
          <KissFlood />
          <BucketListDrawer />
          <header className="hero">
            <div className="sticker s1">🎀</div>
            <div className="sticker s2">🍓</div>
            <p className="hand">happy birthday,</p>
            <h1>{herName}</h1>
            <p className="hero-note">{heroNote}</p>
            <div className="bounce-hint">tap anywhere ♡</div>
          </header>
          <BirthdayCake />
          <TimelineLetters />
          <VinylPlayer />
          <KissVouchers />
          <footer className="foot">
            <p className="hand big">I love you. Always. 💗</p>
          </footer>
        </main>
      )}
    </>
  )
}
