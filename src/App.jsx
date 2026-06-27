import { useState, useEffect } from 'react'
import './App.css'
import { THEME_COLORS } from './data/content'
import BottomNav from './components/BottomNav'
import Today from './pages/Today'
import Browse from './pages/Browse'
import Saved from './pages/Saved'
import Culture from './pages/Culture'
import Settings from './pages/Settings'

export default function App() {
  const [page, setPage] = useState('today')
  const [themeIndex, setThemeIndex] = useState(0)
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem('dao-saved') || '[]') }
    catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('dao-saved', JSON.stringify(saved))
  }, [saved])

  const toggleSave = (id) => {
    setSaved(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id])
  }

  const theme = THEME_COLORS[themeIndex]

  return (
    <div className="app-root" style={{
      '--text-color': theme.text,
      '--accent-color': theme.accent,
    }}>
      {page === 'today'    && <Today />}
      {page === 'browse'   && <Browse saved={saved} onToggleSave={toggleSave} />}
      {page === 'saved'    && <Saved saved={saved} onToggleSave={toggleSave} />}
      {page === 'culture'  && <Culture />}
      {page === 'settings' && <Settings themeIndex={themeIndex} onThemeChange={setThemeIndex} />}
      <BottomNav current={page} onChange={setPage} />
    </div>
  )
}