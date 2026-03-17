// ─── CodeWindow.jsx ────────────────────────────────────────────────────────
import { useState, useEffect } from 'react'
import { HERO_CODE } from '../../data/index.js'

const TOKEN_COLOR = {
  comment:     '#6272a4',
  keyword:     '#ff79c6',
  variable:    '#50fa7b',
  function:    '#50fa7b',
  property:    '#8be9fd',
  string:      '#f1fa8c',
  boolean:     '#bd93f9',
  punctuation: '#f8f8f2',
}

export default function CodeWindow() {
  const [visLines, setVisLines] = useState(0)

  useEffect(() => {
    const iv = setInterval(() => {
      setVisLines((v) => {
        if (v >= HERO_CODE.length) { clearInterval(iv); return v }
        return v + 1
      })
    }, 115)
    return () => clearInterval(iv)
  }, [])

  return (
    <div
      style={{
        background: '#090909',
        border: '1px solid var(--border)',
        borderRadius: '14px',
        overflow: 'hidden',
      }}
    >
      {/* Title bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '12px 16px',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57', display: 'inline-block' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#febc2e', display: 'inline-block' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#28c840', display: 'inline-block' }} />
        <span
          style={{
            marginLeft: 'auto',
            fontFamily: "'Fira Code', monospace",
            fontSize: '11px',
            color: 'var(--muted)',
          }}
        >
          developer.ts
        </span>
      </div>

      {/* Code body */}
      <div
        style={{
          padding: '18px',
          fontFamily: "'Fira Code', monospace",
          fontSize: '12px',
          lineHeight: 1.85,
          minHeight: '200px',
        }}
      >
        {HERO_CODE.slice(0, visLines).map((line, li) => (
          <div
            key={line.lineNum}
            className="code-line-enter"
            style={{ display: 'flex', gap: '16px' }}
          >
            <span style={{ color: 'rgba(255,255,255,0.15)', minWidth: '16px', userSelect: 'none' }}>
              {line.lineNum}
            </span>
            <span>
              {line.tokens.map((tok, ti) => (
                <span
                  key={ti}
                  style={{
                    color: TOKEN_COLOR[tok.type] || '#f8f8f2',
                    fontStyle: tok.type === 'comment' ? 'italic' : 'normal',
                  }}
                >
                  {tok.value}
                </span>
              ))}
              {li === visLines - 1 && visLines < HERO_CODE.length && (
                <span
                  style={{
                    display: 'inline-block',
                    width: '2px',
                    height: '0.9em',
                    background: 'var(--accent)',
                    animation: 'blinkCaret 0.7s infinite',
                    verticalAlign: 'middle',
                    marginLeft: '2px',
                  }}
                />
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
