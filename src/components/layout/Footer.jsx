// ─── Footer.jsx ────────────────────────────────────────────────────────────
import { INFO, FOOTER_NAV, FOOTER_SOCIAL } from '../../data/index.js'
import { scrollToSection } from '../../utils/scroll.js'

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden border-t px-6 py-12 sm:px-12 md:px-16 lg:px-20 bg-[#0a0a0a]"
      style={{ borderColor: 'var(--border)' }}
    >
      {/* Ambient blob - Hidden on small screens for performance and layout cleanups */}
      <div
        className="absolute rounded-full blur-[80px] pointer-events-none hidden sm:block"
        style={{
          width: 300,
          height: 300,
          background: 'radial-gradient(circle,rgba(200,255,0,0.07),transparent 70%)',
          top: '-50px',
          right: '20%',
          opacity: 0.1,
        }}
      />

      {/* Grid Layout - 1 column on mobile, 2 columns on tablet, 4 columns on desktop */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr] gap-10 max-w-[1400px] mx-auto mb-12 pb-10 border-b"
        style={{ borderColor: 'var(--border)' }}
      >
        {/* Brand Section */}
        <div className="flex flex-col items-start">
          <div className="font-display text-[28px] sm:text-[32px] font-bold tracking-[3px] mb-4 text-white">
            R<span style={{ color: 'var(--accent)' }}>.</span>DEV
          </div>
          <p className="text-[13px] font-normal leading-[1.8] max-w-[260px] mb-6 text-zinc-300">
            Full-stack developer crafting digital experiences that are fast, beautiful, and built to last.
          </p>
          <div className="flex items-center gap-2">
            <span
              className="inline-block w-[7px] h-[7px] rounded-full"
              style={{ background: 'var(--accent)', animation: 'pulseDot 2s infinite' }}
            />
            <span className="text-[11px] font-semibold tracking-[2px] uppercase" style={{ color: 'var(--accent)' }}>
              Available for work
            </span>
          </div>
        </div>

        {/* Navigation Section */}
        <div>
          <div className="text-[11px] font-bold tracking-[3px] uppercase mb-5 text-zinc-400">
            Navigation
          </div>
          <div className="flex flex-col items-start gap-2.5">
            {FOOTER_NAV.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="block text-[13px] font-medium bg-transparent border-none cursor-default md:cursor-none text-zinc-300 hover:text-white transition-colors duration-200 text-left p-0"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Social Section */}
        <div>
          <div className="text-[11px] font-bold tracking-[3px] uppercase mb-5 text-zinc-400">
            Socials
          </div>
          <div className="flex flex-col items-start gap-4">
            {FOOTER_SOCIAL.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] font-medium tracking-[1px] uppercase no-underline text-zinc-300 hover:text-[var(--accent)] transition-all duration-300 cursor-default md:cursor-none"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div>
          <div className="text-[11px] font-bold tracking-[3px] uppercase mb-5 text-zinc-400">
            Contact
          </div>
          <div className="flex flex-col items-start gap-2.5 mb-5">
            <a
              href={`mailto:${INFO.email}`}
              className="block text-[13px] font-medium no-underline text-zinc-300 hover:text-white transition-colors duration-200 cursor-default md:cursor-none break-all"
            >
              {INFO.email}
            </a>
            <a
              href="#"
              className="block text-[13px] font-medium no-underline text-zinc-300 hover:text-white transition-colors duration-200 cursor-default md:cursor-none"
            >
              {INFO.site}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar - Responsive text alignment and flex-direction */}
      <div className="flex flex-col sm:flex-row items-center justify-between max-w-[1400px] mx-auto gap-4 text-center sm:text-left">
        <span className="text-[13px] font-medium text-zinc-400">
          © 2025 Rishu · All rights reserved
        </span>
        <span className="text-[11px] font-bold tracking-[2px] uppercase text-zinc-400">
          Crafted with ♥ in India
        </span>
      </div>
    </footer>
  )
}