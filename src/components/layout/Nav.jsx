// ─── Nav.jsx ───────────────────────────────────────────────────────────────
import { useState, useEffect } from 'react'
import { scrollToSection, scrollToTop } from '../../utils/scroll.js'
import useActiveSection from '../../hooks/useActiveSection.js'

const NAV_LINKS = ['About', 'Projects', 'Skills', 'Contact']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false) // Mobile drawer window overlay control state
  const active = useActiveSection()

  // 1. Desktop Sticky Scroll Monitor
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 2. Background Scroll Lock System (Fixes the leak!)
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    
    // Cleanup component unmount hote waqt tak scroll freeze na rahe
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  // Mobile navigation hooks click closer router
  const handleMobileNav = (link) => {
    setIsOpen(false)
    setTimeout(() => {
      scrollToSection(link)
    }, 300) // Delay to let mobile menu drawer close smoothly first
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[500] border-b transition-all duration-300 px-6 sm:px-12 md:px-16 lg:px-20 ${
          scrolled ? 'py-3 bg-[#070707]/90 backdrop-blur-xl' : 'py-5 bg-transparent'
        }`}
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="flex items-center justify-between max-w-[1400px] mx-auto relative">
          
          {/* Logo element */}
          <button
            onClick={() => { setIsOpen(false); scrollToTop(); }}
            className="font-display text-[22px] tracking-[3px] text-white cursor-default md:cursor-none border-none bg-transparent p-0 select-none"
          >
            R<span style={{ color: 'var(--accent)' }}>.</span>DEV
          </button>

          {/* Desktop Links Matrix — Center Display */}
          <div className="hidden md:flex gap-10 absolute left-1/2 -translate-x-1/2">
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollToSection(link)}
                className={`nav-link font-body text-[11px] tracking-[2.5px] uppercase bg-transparent border-none cursor-default md:cursor-none transition-colors duration-200 p-0 ${
                  active === link.toLowerCase()
                    ? 'active text-white'
                    : 'text-[var(--muted)] hover:text-white'
                }`}
              >
                {link}
              </button>
            ))}
          </div>

          {/* Right Action Element — Desktop Display */}
          <div className="hidden md:block">
            <a
              href="https://www.linkedin.com/in/rishudhaked/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-[14px] tracking-[2px] text-black font-black rounded-md no-underline cursor-default md:cursor-none inline-block border-none bg-[var(--accent)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200 px-5 py-2.5 hover:shadow-[0_8px_24px_rgba(200,255,0,0.35)]"
            >
              HIRE ME
            </a>
          </div>

          {/* Mobile Hamburg Trigger Toggle Icon Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex flex-col justify-center items-center gap-1.5 md:hidden w-8 h-8 bg-transparent border-none outline-none cursor-default"
            aria-label="Toggle Menu"
          >
            <span 
              className={`block w-6 h-[1.5px] bg-white transition-transform duration-300 origin-center ${
                isOpen ? 'translate-y-[4px] rotate-45' : ''
              }`} 
            />
            <span 
              className={`block w-6 h-[1.5px] bg-white transition-transform duration-300 origin-center ${
                isOpen ? '-translate-y-[4px] -rotate-45' : ''
              }`} 
            />
          </button>

        </div>
      </nav>

      {/* Full-Screen Next-Level Mobile Menu Drawer Overlay */}
      <div 
        className={`fixed inset-0 z-[490] md:hidden bg-[#070707] transition-all duration-500 flex flex-col justify-between p-8 pt-32 ${
          isOpen ? 'opacity-100 pointer-events-auto visible' : 'opacity-0 pointer-events-none invisible'
        }`}
      >
        {/* Core Links Navigation List */}
        <div className="flex flex-col gap-6 items-start">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => handleMobileNav(link)}
              className="bg-transparent border-none text-left p-0 font-display text-[32px] tracking-[2px] uppercase outline-none active:text-[var(--accent)]"
              style={{ 
                color: active === link.toLowerCase() ? 'var(--accent)' : 'var(--text)' 
              }}
            >
              {link}
            </button>
          ))}
        </div>

        {/* Bottom Panel Actions inside Mobile overlay */}
        <div className="flex flex-col gap-6 w-full border-t pt-8" style={{ borderColor: 'var(--border)' }}>
          <a
            href="https://www.linkedin.com/in/rishudhaked/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center font-display text-[15px] tracking-[2px] text-black font-black bg-[var(--accent)] rounded-lg py-4 no-underline active:scale-[0.98] transition-transform"
          >
            HIRE ME
          </a>
          <span className="text-[10px] tracking-[2px] uppercase opacity-40 text-center font-mono" style={{ color: 'var(--text)' }}>
            © 2026 · rishu.dev
          </span>
        </div>
      </div>
    </>
  )
}