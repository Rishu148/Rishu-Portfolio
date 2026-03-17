import { useEffect } from 'react'

export default function useSkillBars(containerId = 'skillBarsContainer') {
  useEffect(() => {
    const container = document.getElementById(containerId)
    if (!container) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.skill-fill').forEach((bar) => {
              bar.classList.add('active')
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.3 }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [containerId])
}
