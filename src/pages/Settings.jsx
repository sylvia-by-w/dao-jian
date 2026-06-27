import { THEME_COLORS } from '../data/content'

export default function Settings({ themeIndex, onThemeChange }) {
  return (
    <div className="page settings-page">
      <div className="page-title">设置</div>

      <div className="settings-section">
        <div className="settings-label">主题色</div>
        <div className="theme-picker">
          {THEME_COLORS.map((t, i) => (
            <button
              key={i}
              className={`theme-dot ${themeIndex === i ? 'theme-dot-active' : ''}`}
              style={{ background: t.text }}
              onClick={() => onThemeChange(i)}
              title={t.name}
            />
          ))}
        </div>
        <div className="settings-hint">
          当前：{THEME_COLORS[themeIndex].name}
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-label">深色模式</div>
        <div className="settings-value">跟随系统自动切换</div>
      </div>

      <div className="settings-section">
        <div className="settings-label">内容</div>
        <div className="settings-value">道德经句子池 · 10 条（持续更新中）</div>
      </div>

      <div className="settings-section">
        <div className="settings-label">关于</div>
        <div className="settings-value">道间 · 用道教经典给人一个安静的当下瞬间</div>
      </div>
    </div>
  )
}