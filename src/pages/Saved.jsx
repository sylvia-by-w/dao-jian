import { QUOTES } from '../data/content'

export default function Saved({ saved, onToggleSave }) {
  const savedQuotes = QUOTES.filter(q => saved.includes(q.id))

  return (
    <div className="page browse-page">
      <div className="page-title">收藏</div>
      {savedQuotes.length === 0 ? (
        <div className="empty-state">
          <div className="empty-text">尚无收藏</div>
          <div className="empty-sub">在浏览页点击收藏，句子会保存在这里</div>
        </div>
      ) : (
        <div className="quote-list">
          {savedQuotes.map(item => (
            <div key={item.id} className="quote-card">
              <div className="card-source">{item.source}</div>
              <div className="card-quote">
                {item.quote.map((line, i) => <div key={i}>{line}</div>)}
              </div>
              <div className="card-translation">
                {item.translation.map((line, i) => <div key={i}>{line}</div>)}
              </div>
              <button className="save-btn saved" onClick={() => onToggleSave(item.id)}>
                取消收藏
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}