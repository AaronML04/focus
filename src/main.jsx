import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

function Focus({ en }) {
  const [seconds, setSeconds] = useState(1500)
  const [running, setRunning] = useState(false)
  useEffect(() => {
    if (!running || !seconds) return
    const id = setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => clearTimeout(id)
  }, [running, seconds])
  return <>
    <h2>{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2,'0')}</h2>
    <div className="actions">
      <button disabled={!seconds} onClick={() => setRunning(!running)}>{running ? (en ? 'Pause' : 'Pausar') : (en ? 'Start' : 'Iniciar')}</button>
      <button onClick={() => { setRunning(false); setSeconds(1500) }}>{en ? 'Reset' : 'Reiniciar'}</button>
    </div>
  </>
}

function App() {
  const [en, setEn] = useState(() => localStorage.getItem('language') === 'en')
  useEffect(() => {
    document.documentElement.lang = en ? 'en' : 'es'
    localStorage.setItem('language', document.documentElement.lang)
  }, [en])
  return <main>
    <header>
      <h1>Focus</h1>
      <button onClick={() => setEn(!en)}>{en ? 'Español' : 'English'}</button>
    </header>
    <Focus en={en}/>
  </main>
}

createRoot(document.getElementById('root')).render(<App/>)
