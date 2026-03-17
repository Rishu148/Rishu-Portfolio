// ─── Blob.jsx ── animated ambient background blob ──────────────────────────
export default function Blob({ className = '', style = {} }) {
  return (
    <div
      className={`absolute rounded-full blur-[80px] pointer-events-none ${className}`}
      style={style}
    />
  )
}
