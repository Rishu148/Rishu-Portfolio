// ─── Nav.jsx ───────────────────────────────────────────────────────────────
import { useState, useEffect } from 'react'
import { INFO } from '../../data/index.js'
import { scrollToSection, scrollToTop } from '../../utils/scroll.js'
import useActiveSection from '../../hooks/useActiveSection.js'

const NAV_LINKS = ['About', 'Projects', 'Skills', 'Contact']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[500] border-b"
      style={{
        background:           'rgba(7,7,7,0.88)',
        backdropFilter:       'blur(28px)',
        WebkitBackdropFilter: 'blur(28px)',
        borderColor:          'var(--border)',
        padding:              scrolled ? '14px 80px' : '20px 80px',
        transition:           'padding 0.3s ease',
      }}
    >
      <div className="flex items-center justify-between max-w-[1400px] mx-auto relative">
        {/* Logo */}
        <button
          onClick={scrollToTop}
          className="font-display text-[22px] tracking-[3px] text-white cursor-none border-none bg-transparent"
        >
          R<span style={{ color: 'var(--accent)' }}>.</span>DEV
        </button>

        {/* Centre links */}
        <div className="hidden md:flex gap-10 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollToSection(link)}
              className={`nav-link font-body text-[11px] tracking-[2.5px] uppercase bg-transparent border-none cursor-none transition-colors duration-200 ${
                active === link.toLowerCase()
                  ? 'active text-white'
                  : 'text-[var(--muted)] hover:text-white'
              }`}
            >
              {link}
            </button>
          ))}
        </div>

        {/* Hire Me CTA */}
        <a
          href="https://www.linkedin.com/in/rishudhaked/"
          target="_blank"
          className="font-display text-[15px] tracking-[2.5px] text-black rounded-[5px] no-underline cursor-none transition-all duration-200 hover:-translate-y-0.5"
          style={{
            background:  'var(--accent)',
            padding:     '8px 22px',
            boxShadow:   'none',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 8px 28px rgba(200,255,0,0.38)' }}
          onMouseLeave={(e) => { e.currentTarget.style.boxShadow = 'none' }}
        >
          HIRE ME
        </a>
      </div>
    </nav>
  )
}
