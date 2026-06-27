import { useState } from 'react'
import { CLASSICS, HISTORY, SECTS, FESTIVALS } from '../data/content'

const TABS = ['经典', '历史', '流派', '节日']

function Classics() {
  return (
    <div className="culture-content">
      {CLASSICS.map((c, i) => (
        <div key={i} className={`culture-card ${c.primary ? 'card-primary' : ''}`}>
          <div className="culture-card-header">
            <div className="culture-card-name">{c.name}</div>
            <div className="culture-card-meta">{c.author} · {c.dynasty}</div>
          </div>
          <div className="culture-card-desc">{c.desc}</div>
          {c.primary && <div className="primary-badge">开屏内容来源</div>}
        </div>
      ))}
    </div>
  )
}

function History() {
  return (
    <div className="culture-content">
      <div className="timeline">
        {HISTORY.map((item, i) => (
          <div key={i} className="tl-item">
            <div className="tl-left">
              <div className="tl-year">{item.year}</div>
              <div className="tl-dot" />
              {i < HISTORY.length - 1 && <div className="tl-line" />}
            </div>
            <div className="tl-content">
              <div className="tl-title">{item.title}</div>
              <div className="tl-desc">{item.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Sects() {
  return (
    <div className="culture-content">
      {SECTS.map((s, i) => (
        <div key={i} className="culture-card">
          <div className="culture-card-header">
            <div className="culture-card-name">{s.name}</div>
            <div className="culture-card-meta">{s.tag}</div>
          </div>
          <div className="culture-card-desc">{s.desc}</div>
          <div className="sect-features">
            {s.features.map((f, j) => (
              <span key={j} className="sect-tag">{f}</span>
            ))}
          </div>
          <div className="sect-temple">代表道观 · {s.temple}</div>
        </div>
      ))}
    </div>
  )
}

function Festivals() {
  const types = ['节日', '神诞', '斋日']
  return (
    <div className="culture-content">
      {types.map(type => (
        <div key={type} className="fest-group">
          <div className="fest-group-title">{type}</div>
          {FESTIVALS.filter(f => f.type === type).map((f, i) => (
            <div key={i} className="fest-item">
              <div className="fest-date">{f.date}</div>
              <div className="fest-info">
                <div className="fest-name">{f.name}</div>
                <div className="fest-desc">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default function Culture() {
  const [tab, setTab] = useState(0)

  return (
    <div className="page culture-page">
      <div className="page-title">文化</div>
      <div className="culture-tabs">
        {TABS.map((t, i) => (
          <button
            key={i}
            className={`culture-tab ${tab === i ? 'culture-tab-active' : ''}`}
            onClick={() => setTab(i)}
          >
            {t}
          </button>
        ))}
      </div>
      {tab === 0 && <Classics />}
      {tab === 1 && <History />}
      {tab === 2 && <Sects />}
      {tab === 3 && <Festivals />}
    </div>
  )
}