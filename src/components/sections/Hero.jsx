import { useState, useEffect } from 'react'
import { INFO, STACK, MQ_ITEMS, HERO_CODE } from '../../data/index.js'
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
      className="relative overflow-hidden border-b flex flex-col justify-between"
      style={{ minHeight: '100vh', paddingTop: '77px', borderColor: 'var(--border)' }}
    >
      {/* Background Dot Grid */}
      <div className="dot-grid absolute inset-0 pointer-events-none opacity-40" />

      {/* Ambient Blobs */}
      <div
        className="absolute rounded-full blur-[80px] pointer-events-none animate-[blobDrift1_18s_ease-in-out_infinite_alternate]"
        style={{
          width: 'min(100vw, 600px)',
          height: 'min(100vw, 600px)',
          background: 'radial-gradient(circle,rgba(200,255,0,0.15),transparent 70%)',
          top: -200, left: -200, opacity: 0.08,
        }}
      />
      <div
        className="absolute rounded-full blur-[80px] pointer-events-none animate-[blobDrift2_22s_ease-in-out_infinite_alternate]"
        style={{
          width: 'min(100vw, 400px)',
          height: 'min(100vw, 400px)',
          background: 'radial-gradient(circle,rgba(123,97,255,0.12),transparent 70%)',
          bottom: 100, right: 80, opacity: 0.07,
        }}
      />

      {/* Marquee Strip */}
      <div
        className="w-full border-b overflow-hidden flex items-center bg-[rgba(0,0,0,0.2)] backdrop-blur-sm"
        style={{ height: 36, borderColor: 'var(--border)' }}
      >
        <div className="flex whitespace-nowrap animate-[marqueeScroll_26s_linear_infinite]">
          {[...MQ_ITEMS, ...MQ_ITEMS].map((item, i) => (
            <span
              key={i}
              className="font-display text-[12px] tracking-[3px] mr-8"
              style={{ color: 'var(--accent)', opacity: 0.5 }}
            >
              {item} <span className="opacity-0.3">·</span>&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* Main Responsive Grid Layout */}
      <div className="flex-grow grid grid-cols-1 lg:grid-cols-[1fr_440px] max-w-[1600px] w-full mx-auto px-6 sm:px-12 md:px-16 lg:px-20 items-center gap-12">
        
        {/* LEFT COLUMN */}
        <div className="flex flex-col justify-center py-12 lg:py-16">
          
          {/* Status Badge */}
          <div 
            className="inline-flex items-center gap-2 rounded-full w-fit mb-7 px-3.5 py-1.5 border animate-[fadeUp_0.6s_ease_0.1s_both]"
            style={{ borderColor: 'rgba(200,255,0,0.3)', background: 'rgba(200,255,0,0.06)' }}
          >
            <span className="inline-block w-[7px] h-[7px] rounded-full animate-[pulseDot_2s_infinite]" style={{ background: 'var(--accent)' }} />
            <span className="text-[11px] tracking-[2.5px] uppercase font-medium" style={{ color: 'var(--accent)' }}>
              Available for work
            </span>
          </div>

          {/* Title - Fixed weight to match original thin aesthetic */}
          <div
            className="font-display mb-7 tracking-tight flex flex-col gap-1"
            style={{ fontSize: 'clamp(44px, 7.5vw, 110px)', lineHeight: 0.88, color: 'var(--text)' }}
          >
            <span className="block animate-[fadeUp_0.7s_ease_0.25s_both]">
              FULL-STACK
            </span>
            <span
              className="inline-flex items-center gap-2 animate-[fadeUp_0.7s_ease_0.3s_both]"
              style={{
                WebkitTextStroke: '1.5px rgba(255,255,255,0.2)',
                color: 'transparent',
              }}
            >
              {scrambled}
              {!scrDone && (
                <span
                  className="inline-block w-[3px] align-middle h-[0.74em] animate-[blinkCaret_0.7s_infinite]"
                  style={{ background: 'var(--accent)' }}
                />
              )}
            </span>
            <span
              className="block animate-[fadeUp_0.7s_ease_0.45s_both]"
              style={{ color: 'var(--accent)' }}
            >
              &amp; CREATOR.
            </span>
          </div>

          {/* Subtext */}
          <p 
            className="text-[14px] font-light leading-[1.8] max-w-[450px] mb-8 animate-[fadeUp_0.7s_ease_0.55s_both]"
            style={{ color: 'var(--muted)' }}
          >
            {INFO.tagline}
          </p>

          {/* Stack Pills */}
          <div className="flex flex-wrap gap-2 mb-9 animate-[fadeUp_0.7s_ease_0.63s_both]">
            {STACK.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="text-[10px] tracking-[2px] uppercase px-3 py-1.5 rounded border bg-[rgba(255,255,255,0.01)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[rgba(200,255,0,0.04)] cursor-default md:cursor-none"
                style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 items-center animate-[fadeUp_0.7s_ease_0.71s_both]">
            <button
              onClick={() => scrollToSection('projects')}
              className="font-display text-[18px] tracking-[2px] text-black rounded-lg border-none hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(200,255,0,0.3)] active:scale-[0.98] transition-all duration-200 px-7 py-3.5 cursor-default md:cursor-none"
              style={{ background: 'var(--accent)' }}
            >
              VIEW WORK
            </button>
            <a
              href="/resume_rishu_dhaked.pdf"
              download="Rishu_CV.pdf"
              className="font-display text-[18px] tracking-[2px] rounded-lg no-underline border active:scale-[0.98] transition-all duration-200 px-7 py-3.5 cursor-default md:cursor-none text-center"
              style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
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
            className="flex items-center gap-3 mt-12 animate-[fadeUp_0.7s_ease_0.8s_both]"
          >
            <div className="relative overflow-hidden" style={{ width: 48, height: 1, background: 'var(--border)' }}>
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

        {/* RIGHT COLUMN — Centered Code Window Container */}
        <div className="hidden lg:flex flex-col justify-center items-center h-full max-h-[420px] py-6 pl-12 hero-right-col" style={{ borderLeft: '1px solid var(--border)' }}>
          <div
            className="w-full rounded-[14px] overflow-hidden bg-[#090909] border"
            style={{ borderColor: 'var(--border)' }}
          >
            {/* Title bar */}
            <div className="flex items-center gap-1.5 px-4 py-3 border-b" style={{ borderColor: 'var(--border)' }}>
              <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-auto font-mono text-[11px]" style={{ color: 'var(--muted)' }}>
                developer.js
              </span>
            </div>

            {/* Code body */}
            <div className="p-4 font-mono text-[12px] leading-[1.85] min-h-[210px] text-left">
              {HERO_CODE.slice(0, visLines).map((line, li) => (
                <div key={line.lineNum} className="flex gap-4">
                  <span className="select-none min-w-[16px] text-right" style={{ color: 'rgba(255,255,255,0.15)' }}>{line.lineNum}</span>
                  <span style={{ color: 'var(--text)' }}>
                    {line.tokens.map((tok, ti) => (
                      <span key={ti} style={{ color: TOKEN_COLOR[tok.type] || '#f8f8f2', fontStyle: tok.type === 'comment' ? 'italic' : 'normal' }}>
                        {tok.value}
                      </span>
                    ))}
                    {li === visLines - 1 && visLines < HERO_CODE.length && (
                      <span className="inline-block w-[2px] align-middle ml-0.5 h-[0.9em] animate-[blinkCaret_0.7s_infinite]" style={{ background: 'var(--accent)' }} />
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Global Bottom Bar */}
      <div
        className="w-full flex items-center justify-between flex-wrap gap-4 border-t py-4 px-6 sm:px-12 md:px-16 lg:px-20 bg-[rgba(0,0,0,0.2)] mt-auto"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="flex items-center gap-1">
          {['GitHub', 'LinkedIn'].map((s, i, arr) => (
            <div key={s} className="flex items-center">
              <a
                href={s === 'GitHub' ? 'https://github.com/rishu148' : 'https://linkedin.com/in/rishudhaked'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] tracking-[2px] uppercase no-underline px-3 cursor-default md:cursor-none transition-colors duration-200"
                style={{ color: 'var(--muted)' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text)' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--muted)' }}
              >
                {s}
              </a>
              {i < arr.length - 1 && <span className="text-[12px] opacity-20 select-none" style={{ color: 'var(--border)' }}>|</span>}
            </div>
          ))}
        </div>
        <span className="text-[10px] tracking-[2px] uppercase font-mono" style={{ color: 'var(--muted)' }}>© 2026 · rishu.dev</span>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .flex-grow.grid { grid-template-columns: 1fr !important; padding: 0 24px !important; }
          .hero-right-col { display: none !important; }
        }
      `}</style>
    </section>
  )
}