import { QUOTES } from '../data/content'

export default function Browse({ saved, onToggleSave }) {
  return (
    <div className="page browse-page">
      <div className="page-title">浏览</div>
      <div className="quote-list">
        {QUOTES.map(item => (
          <div key={item.id} className="quote-card">
            <div className="card-source">{item.source}</div>
            <div className="card-quote">
              {item.quote.map((line, i) => <div key={i}>{line}</div>)}
            </div>
            <div className="card-translation">
              {item.translation.map((line, i) => <div key={i}>{line}</div>)}
            </div>
            <button
              className={`save-btn ${saved.includes(item.id) ? 'saved' : ''}`}
              onClick={() => onToggleSave(item.id)}
            >
              {saved.includes(item.id) ? '已收藏' : '收藏'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}