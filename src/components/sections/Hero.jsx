// ─── Hero.jsx ──────────────────────────────────────────────────────────────
import { useState, useEffect } from 'react'
import { INFO, STACK, STATS, MQ_ITEMS, HERO_CODE } from '../../data/index.js'
import useScramble from '../../hooks/useScramble.js'
import { scrollToSection } from '../../utils/scroll.js'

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

export default function Hero() {
  const { text: scrambled, done: scrDone } = useScramble()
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
    <section
      id="hero"
      className="relative overflow-hidden border-b"
      style={{ minHeight: '100vh', paddingTop: '77px', borderColor: 'var(--border)' }}
    >
      {/* Dot grid */}
      <div className="dot-grid" />

      {/* Ambient blobs */}
      <div
        className="absolute rounded-full blur-[80px] pointer-events-none"
        style={{
          width: 600, height: 600,
          background: 'radial-gradient(circle,rgba(200,255,0,0.15),transparent 70%)',
          top: -200, left: -200, opacity: 0.08,
          animation: 'blobDrift1 18s ease-in-out infinite alternate',
        }}
      />
      <div
        className="absolute rounded-full blur-[80px] pointer-events-none"
        style={{
          width: 400, height: 400,
          background: 'radial-gradient(circle,rgba(123,97,255,0.12),transparent 70%)',
          bottom: 100, right: 80, opacity: 0.07,
          animation: 'blobDrift2 22s ease-in-out infinite alternate',
        }}
      />

      {/* Marquee strip */}
      <div
        className="w-full border-b overflow-hidden flex items-center"
        style={{ height: 36, borderColor: 'var(--border)' }}
      >
        <div
          className="flex whitespace-nowrap"
          style={{ animation: 'marqueeScroll 26s linear infinite' }}
        >
          {[...MQ_ITEMS, ...MQ_ITEMS].map((item, i) => (
            <span
              key={i}
              className="font-display text-[12px] tracking-[3px] mr-8"
              style={{ color: 'var(--accent)', opacity: 0.5 }}
            >
              {item} <span style={{ opacity: 0.3 }}>·</span>&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* Main grid */}
      <div
        className="hero-main-grid max-w-[1600px] mx-auto"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 420px',
          padding: '0 80px',
          minHeight: 'calc(100vh - 77px - 36px)',
        }}
      >
        {/* LEFT */}
        <div className="flex flex-col justify-center pr-20 py-16">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 rounded-full w-fit mb-7"
            style={{
              padding: '6px 14px',
              border: '1px solid rgba(200,255,0,0.3)',
              background: 'rgba(200,255,0,0.06)',
              animation: 'fadeUp 0.6s ease 0.1s both',
            }}
          >
            <span
              className="inline-block w-[7px] h-[7px] rounded-full"
              style={{ background: 'var(--accent)', animation: 'pulseDot 2s infinite' }}
            />
            <span className="text-[11px] tracking-[2.5px] uppercase font-medium" style={{ color: 'var(--accent)' }}>
              Available for work
            </span>
          </div>

          {/* Title */}
          <div
            className="font-display mb-7"
            style={{ fontSize: 'clamp(68px,9vw,144px)', lineHeight: 0.87 }}
          >
            <span className="block" style={{ animation: 'fadeUp 0.7s ease 0.25s both' }}>
              FULL-STACK
            </span>
            <span
              className="inline-flex items-center gap-2"
              style={{
                WebkitTextStroke: '1.5px rgba(255,255,255,0.2)',
                color: 'transparent',
                animation: 'fadeUp 0.7s ease 0.3s both',
              }}
            >
              {scrambled}
              {!scrDone && (
                <span
                  className="inline-block w-[3px] align-middle"
                  style={{
                    height: '0.74em',
                    background: 'var(--accent)',
                    animation: 'blinkCaret 0.7s infinite',
                  }}
                />
              )}
            </span>
            <span
              className="block"
              style={{ color: 'var(--accent)', animation: 'fadeUp 0.7s ease 0.45s both' }}
            >
              &amp; CREATOR.
            </span>
          </div>

          {/* Subtext */}
          <p
            className="text-[14px] font-light leading-[1.8] max-w-[440px] mb-6"
            style={{ color: 'var(--muted)', animation: 'fadeUp 0.7s ease 0.55s both' }}
          >
            {INFO.tagline}
          </p>

          {/* Stack pills */}
          <div
            className="flex flex-wrap gap-2 mb-8"
            style={{ animation: 'fadeUp 0.7s ease 0.63s both' }}
          >
            {STACK.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="text-[10px] tracking-[2px] uppercase px-3 py-1.5 rounded cursor-none transition-all duration-200"
                style={{
                  border: '1px solid var(--border)',
                  color: 'var(--muted)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--accent)'
                  e.currentTarget.style.color = 'var(--accent)'
                  e.currentTarget.style.background = 'rgba(200,255,0,0.06)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.color = 'var(--muted)'
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div
            className="flex gap-3.5 mb-12"
            style={{ animation: 'fadeUp 0.7s ease 0.71s both' }}
          >
            <button
              onClick={() => scrollToSection('projects')}
              className="font-display text-[18px] tracking-[2px] text-black rounded-lg border-none cursor-none transition-all duration-200"
              style={{ background: 'var(--accent)', padding: '14px 32px' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(200,255,0,0.35)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = ''
                e.currentTarget.style.boxShadow = ''
              }}
            >
              VIEW WORK
            </button>
            <a
              href="/resume_rishu_dhaked.pdf"
              download="Rishu_CV.pdf"
              className="font-display text-[18px] tracking-[2px] rounded-lg no-underline cursor-none transition-all duration-200"
              style={{
                background: 'transparent',
                color: 'var(--muted)',
                border: '1px solid var(--border)',
                padding: '14px 32px',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--text)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.3)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--muted)'
                e.currentTarget.style.borderColor = 'var(--border)'
              }}
            >
              DOWNLOAD CV
            </a>
          </div>

          {/* Scroll hint */}
          <div
            className="flex items-center gap-3"
            style={{ animation: 'fadeUp 0.7s ease 0.8s both' }}
          >
            <div
              className="relative overflow-hidden"
              style={{ width: 48, height: 1, background: 'var(--border)' }}
            >
              <div
                className="absolute top-0 h-full w-full"
                style={{ background: 'var(--accent)', animation: 'scanLine 2s ease-in-out infinite' }}
              />
            </div>
            <span className="text-[9px] tracking-[3px] uppercase" style={{ color: 'var(--muted)' }}>
              Scroll to Explore
            </span>
          </div>
        </div>

        {/* RIGHT — Code Editor */}
        <div
          className="hero-right-col flex flex-col justify-center gap-3.5 py-16 pl-12"
          style={{ borderLeft: '1px solid var(--border)' }}
        >
          {/* Code window */}
          <div
            className="rounded-[14px] overflow-hidden"
            style={{ background: '#090909', border: '1px solid var(--border)' }}
          >
            {/* Title bar */}
            <div
              className="flex items-center gap-1.5 px-4 py-3"
              style={{ borderBottom: '1px solid var(--border)' }}
            >
              <span className="w-[10px] h-[10px] rounded-full" style={{ background: '#ff5f57' }} />
              <span className="w-[10px] h-[10px] rounded-full" style={{ background: '#febc2e' }} />
              <span className="w-[10px] h-[10px] rounded-full" style={{ background: '#28c840' }} />
              <span className="ml-auto font-mono text-[11px]" style={{ color: 'var(--muted)' }}>
                developer.ts
              </span>
            </div>

            {/* Code body */}
            <div className="p-4 font-mono text-[12px] leading-[1.85] min-h-[210px]">
              {HERO_CODE.slice(0, visLines).map((line, li) => (
                <div
                  key={line.lineNum}
                  className="flex gap-4 code-line-enter"
                >
                  <span className="select-none min-w-[16px]" style={{ color: 'rgba(255,255,255,0.15)' }}>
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
                        className="inline-block w-[2px] align-middle ml-0.5"
                        style={{
                          height: '0.9em',
                          background: 'var(--accent)',
                          animation: 'blinkCaret 0.7s infinite',
                        }}
                      />
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 rounded-xl overflow-hidden"
            style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}
          >
            {STATS.map((s, i) => (
              <div
                key={i}
                className="p-4 text-center cursor-none transition-colors duration-200"
                style={{ borderRight: i < STATS.length - 1 ? '1px solid var(--border)' : 'none' }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent' }}
              >
                <div className="font-display text-[30px] leading-none" style={{ color: 'var(--accent)' }}>
                  {s.value}
                </div>
                <div className="text-[9px] tracking-[2px] uppercase mt-1" style={{ color: 'var(--muted)' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Open to work card */}
          <div
            className="flex items-center justify-between px-4 py-3.5 rounded-[10px] border-glow"
            style={{
              border: '1px solid rgba(200,255,0,0.2)',
              background: 'rgba(200,255,0,0.04)',
            }}
          >
            <div className="flex items-center gap-2">
              <span
                className="inline-block w-[7px] h-[7px] rounded-full"
                style={{ background: 'var(--accent)', animation: 'pulseDot 2s infinite' }}
              />
              <span className="text-[11px] tracking-[2px] uppercase" style={{ color: 'var(--accent)' }}>
                Open to Work
              </span>
            </div>
            <span className="text-[10px] tracking-[1px]" style={{ color: 'var(--muted)' }}>
              Reply within {INFO.replyTime}
            </span>
          </div>
        </div>
      </div>

      {/* Footer bar */}
      <div
        className="flex items-center justify-between flex-wrap gap-3 border-t"
        style={{ padding: '14px 80px', borderColor: 'var(--border)' }}
      >
        <div className="flex items-center">
          {['GitHub', 'LinkedIn'].map((s, i, arr) => (
            <span key={s} className="flex items-center">
              <a
                href={s === 'GitHub' ? 'https://github.com/rishu148' : 'https://linkedin.com/in/rishudhaked'} target="_blank" rel="noopener noreferrer"
                className="text-[10px] tracking-[2px] uppercase no-underline px-4 cursor-none transition-colors duration-200"
                style={{ color: 'var(--muted)' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text)' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--muted)' }}
              >
                {s}
              </a>
              {i < arr.length - 1 && (
                <span className="text-[16px]" style={{ color: 'var(--border)' }}>|</span>
              )}
            </span>
          ))}
        </div>
        <span className="text-[10px] tracking-[2px] uppercase" style={{ color: 'var(--muted)' }}>
          © 2026 · rishu.dev
        </span>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-main-grid { grid-template-columns: 1fr !important; padding: 0 24px !important; }
          .hero-right-col { display: none !important; }
        }
      `}</style>
    </section>
  )
}
