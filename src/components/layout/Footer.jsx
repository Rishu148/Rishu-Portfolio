// ─── Footer.jsx ────────────────────────────────────────────────────────────
import { INFO, FOOTER_NAV, FOOTER_SOCIAL } from '../../data/index.js'
import { scrollToSection } from '../../utils/scroll.js'

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden border-t"
      style={{ padding: '60px 80px', borderColor: 'var(--border)' }}
    >
      {/* Ambient blob */}
      <div
        className="absolute rounded-full blur-[80px] pointer-events-none"
        style={{
          width: 300, height: 300,
          background: 'radial-gradient(circle,rgba(200,255,0,0.07),transparent 70%)',
          top: '-50px', right: '20%', opacity: 0.1,
        }}
      />

      {/* Grid */}
      <div
        className="grid gap-10 max-w-[1400px] mx-auto mb-12 pb-10 border-b"
        style={{
          gridTemplateColumns: '1.2fr 1fr 1fr 1fr',
          borderColor: 'var(--border)',
        }}
      >
        {/* Brand */}
        <div>
          <div className="font-display text-[32px] tracking-[3px] mb-4">
            R<span style={{ color: 'var(--accent)' }}>.</span>DEV
          </div>
          <p className="text-[13px] leading-[1.8] max-w-[260px] mb-6" style={{ color: 'var(--muted)' }}>
            Full-stack developer crafting digital experiences that are fast, beautiful, and built to last.
          </p>
          <div className="flex items-center gap-2">
            <span
              className="inline-block w-[7px] h-[7px] rounded-full"
              style={{ background: 'var(--accent)', animation: 'pulseDot 2s infinite' }}
            />
            <span className="text-[11px] tracking-[2px] uppercase" style={{ color: 'var(--accent)' }}>
              Available for work
            </span>
          </div>
        </div>

        {/* Nav */}
        <div>
          <div className="text-[10px] tracking-[3px] uppercase mb-5" style={{ color: 'var(--muted)' }}>
            Navigation
          </div>
          {FOOTER_NAV.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="block text-[13px] mb-2.5 bg-transparent border-none cursor-none transition-colors duration-200 text-left"
              style={{ color: 'var(--muted2)' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--muted2)' }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Social */}
     <div className="flex flex-col gap-6" style={{ color: 'var(--muted)' }}>
  {FOOTER_SOCIAL.map((social) => (
    <a
      key={social.name}
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-[13px] tracking-[1px] uppercase no-underline transition-all duration-300"
      style={{ 
        color: 'var(--muted)', 
        fontFamily: 'var(--font-display)' 
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')}
      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--muted)')}
    >
      {social.name}
    </a>
  ))}
</div>

        {/* Contact */}
        <div>
          <div className="text-[10px] tracking-[3px] uppercase mb-5" style={{ color: 'var(--muted)' }}>
            Contact
          </div>
          <a
            href={`mailto:${INFO.email}`}
            className="block text-[13px] mb-2.5 no-underline transition-colors duration-200 cursor-none"
            style={{ color: 'var(--muted2)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text)' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--muted2)' }}
          >
            {INFO.email}
          </a>
          <a
            href="#"
            className="block text-[13px] mb-5 no-underline transition-colors duration-200 cursor-none"
            style={{ color: 'var(--muted2)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--text)' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--muted2)' }}
          >
            {INFO.site}
          </a>
          <div className="text-[10px] tracking-[3px] uppercase mb-1" style={{ color: 'var(--muted)' }}>
            Response Time
          </div>
          <div className="text-[13px]" style={{ color: 'var(--muted2)' }}>
            Within {INFO.replyTime}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between max-w-[1400px] mx-auto flex-wrap gap-3">
        <span className="text-[12px]" style={{ color: 'var(--muted)' }}>
          © 2025 Rishu · All rights reserved
        </span>
        <span className="text-[11px] tracking-[2px] uppercase" style={{ color: 'var(--muted)' }}>
          Crafted with ♥ in India
        </span>
      </div>
    </footer>
  )
}
