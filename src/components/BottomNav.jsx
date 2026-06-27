const TABS = [
  { id: 'today',    label: '今日' },
  { id: 'browse',   label: '浏览' },
  { id: 'saved',    label: '收藏' },
  { id: 'culture',  label: '文化' },
  { id: 'settings', label: '设置' },
]

export default function BottomNav({ current, onChange }) {
  return (
    <nav className="bottom-nav">
      {TABS.map(tab => (
        <button
          key={tab.id}
          className={`nav-item ${current === tab.id ? 'nav-active' : ''}`}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  )
}