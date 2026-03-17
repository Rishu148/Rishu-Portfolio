// ─── SectionHeader.jsx ─────────────────────────────────────────────────────
export default function SectionHeader({ tag, ghost, highlight, plain = '' }) {
  return (
    <div className="reveal mb-16">
      <div className="section-tag">{tag}</div>
      <h2
        className="font-display mb-5"
        style={{
          fontSize: 'clamp(50px, 7vw, 96px)',
          lineHeight: 0.9,
          letterSpacing: '1px',
        }}
      >
        {ghost && <span className="ghost-stroke block">{ghost}</span>}
        {plain && <span className="block">{plain}</span>}
        {highlight && (
          <span style={{ color: 'var(--accent)' }}>{highlight}</span>
        )}
      </h2>
      <div className="w-10 h-0.5" style={{ background: 'var(--accent)' }} />
    </div>
  )
}
