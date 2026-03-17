// ─── App.jsx ───────────────────────────────────────────────────────────────
import useCursor  from './hooks/useCursor.js'
import useReveal  from './hooks/useReveal.js'
import Nav         from './components/layout/Nav.jsx'
import Footer      from './components/layout/Footer.jsx'
import Hero        from './components/sections/Hero.jsx'
import About       from './components/sections/About.jsx'
import Projects    from './components/sections/Projects.jsx'
import Skills      from './components/sections/Skills.jsx'
import Contact     from './components/sections/Contact.jsx'

export default function App() {
  const { dotRef, ringRef } = useCursor()
  useReveal()

  return (
    <>
      {/* Grain overlay */}
      <div className="noise-overlay" />

      {/* Custom cursor */}
      <div className="cursor-dot"  ref={dotRef}  />
      <div className="cursor-ring" ref={ringRef} />

      <Nav />

      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
