import { useEffect, useRef } from 'react'

export default function useCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let ringX = 0, ringY = 0, dotX = 0, dotY = 0
    let rafId = null

    const onMove = (e) => {
      dotX = e.clientX
      dotY = e.clientY
      dot.style.left = dotX + 'px'
      dot.style.top  = dotY + 'px'
    }

    const animate = () => {
      ringX += (dotX - ringX) * 0.1
      ringY += (dotY - ringY) * 0.1
      ring.style.left = ringX + 'px'
      ring.style.top  = ringY + 'px'
      rafId = requestAnimationFrame(animate)
    }

    const addHover = () => {
      dot.classList.add('hovering')
      ring.classList.add('hovering')
    }
    const removeHover = () => {
      dot.classList.remove('hovering')
      ring.classList.remove('hovering')
    }

    const attachHovers = () => {
      document
        .querySelectorAll('a, button, [data-cursor-hover]')
        .forEach(el => {
          el.addEventListener('mouseenter', addHover)
          el.addEventListener('mouseleave', removeHover)
        })
    }

    window.addEventListener('mousemove', onMove)
    rafId = requestAnimationFrame(animate)
    attachHovers()

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return { dotRef, ringRef }
}
