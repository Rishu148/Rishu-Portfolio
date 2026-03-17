// ─── PulseDot.jsx ──────────────────────────────────────────────────────────
export default function PulseDot({ size = 7 }) {
  return (
    <span
      className="inline-block rounded-full animate-pulseDot"
      style={{
        width: size,
        height: size,
        background: 'var(--accent)',
        flexShrink: 0,
      }}
    />
  )
}
