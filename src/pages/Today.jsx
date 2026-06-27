import { TODAY } from '../data/content'

export default function Today() {
  return (
    <div className="page opening">
      <div className="date">{TODAY.lunar}</div>
      <div className="line-deco" />
      <div className="classic">
        <div className="source">{TODAY.source}</div>
        <div className="quote">
          {TODAY.quote.map((line, i) => <div key={i}>{line}</div>)}
        </div>
        <div className="translation">
          {TODAY.translation.map((line, i) => <div key={i}>{line}</div>)}
        </div>
      </div>
      <div className="divider" />
      <div className="yiji">
        <div className="yi-col">
          <div className="col-label">宜</div>
          <div className="col-dot" />
          {TODAY.yi.map((item, i) => <div key={i} className="col-item">{item}</div>)}
        </div>
        <div className="yiji-sep" />
        <div className="yi-col">
          <div className="col-label">忌</div>
          <div className="col-dot" />
          {TODAY.ji.map((item, i) => <div key={i} className="col-item">{item}</div>)}
        </div>
      </div>
      {TODAY.festival && <div className="festival">{TODAY.festival}</div>}
    </div>
  )
}