// ─── StackPill.jsx ─────────────────────────────────────────────────────────
import { useState } from 'react'

export default function StackPill({ label }) {
  const [hovered, setHovered] = useState(false)

  return (
    <span
      data-cursor-hover
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontSize: '10px',
        letterSpacing: '2px',
        textTransform: 'uppercase',
        padding: '5px 12px',
        borderRadius: '4px',
        border: `1px solid ${hovered ? 'var(--accent)' : 'var(--border)'}`,
        color: hovered ? 'var(--accent)' : 'var(--muted)',
        background: hovered ? 'rgba(200,255,0,0.06)' : 'transparent',
        transition: 'border-color .2s, color .2s, background .2s',
        cursor: 'none',
        display: 'inline-block',
      }}
    >
      {label}
    </span>
  )
}
