import { useState, useEffect } from 'react'

const SECTIONS = ['about', 'projects', 'skills', 'services', 'testimonials', 'contact']

export default function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => {
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i])
        if (el && window.scrollY >= el.offsetTop - 160) {
          setActive(SECTIONS[i])
          return
        }
      }
      setActive('')
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return active
}
