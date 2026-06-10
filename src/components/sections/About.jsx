import { ABOUT_BIO, TRAITS } from '../../data/index.js'
import SectionHeader from '../ui/SectionHeader.jsx'

export default function About() {
  // Frontend Specialization focused architectural pillars
  const FRONTEND_FOCUS = [
    {
      num: "01",
      title: "UI Engine & Design Systems",
      desc: "Translating sophisticated bento grids, glassmorphic themes, and design tokens into highly organized, theme-driven Tailwind layouts."
    },
    {
      num: "02",
      title: "Motion & Micro-interactions",
      desc: "Crafting fluid, high-performance interactions and page state transitions using tools like Framer Motion and GSAP without dropping layout frames."
    },
    {
      num: "03",
      title: "Rendering Optimization",
      desc: "Deep focus on React internals, reconciliation optimization, preventing unnecessary re-renders, and maintaining a solid lighthouse score."
    }
  ]

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b px-6 py-16 sm:px-12 md:px-16 lg:px-20 lg:py-28 bg-[#0a0a0a]"
      style={{ borderColor: 'var(--border)' }}
    >
      {/* Ambient blob */}
      <div
        className="absolute rounded-full blur-[80px] pointer-events-none animate-[blobDrift3_14s_ease-in-out_infinite_alternate]"
        style={{
          width: 500, height: 500,
          background: 'radial-gradient(circle,rgba(123,97,255,0.1),transparent 70%)',
          top: -100, right: -100, opacity: 0.08,
        }}
      />

      <SectionHeader tag="About Me" ghost="THE HUMAN" plain=" BEHIND " highlight="CODE." />

      {/* Grid — Clean 1 column on mobile/tablet, 2 columns on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 max-w-[1400px] mx-auto mt-10 lg:mt-16">
        
        {/* Left Column — Bio + Traits */}
        <div className="reveal-left flex flex-col justify-between">
          <div className="mb-8 lg:mb-10">
            {ABOUT_BIO.map((para, i) => (
              <p
                key={i}
                className="text-[14px] sm:text-[15px] font-normal leading-[1.85] mb-4 text-zinc-300"
                dangerouslySetInnerHTML={{ __html: para }}
              />
            ))}
          </div>

          {/* Trait cards 2x2 with pure Tailwind transitions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {TRAITS.map((trait) => (
              <div
                key={trait.title}
                className="rounded-[14px] p-5 cursor-default md:cursor-none bg-[var(--surface)] border transition-all duration-300 hover:border-[rgba(200,255,0,0.25)] hover:bg-[rgba(200,255,0,0.02)] hover:-translate-y-1"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="text-[22px] mb-2.5">{trait.icon}</div>
                <div className="text-[11px] tracking-[2px] uppercase font-bold mb-1.5 text-white">
                  {trait.title}
                </div>
                <div className="text-[12px] leading-[1.6] text-zinc-400">
                  {trait.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column — Frontend Specialization Pillars */}
        <div className="reveal-right flex flex-col justify-start">
          <div className="text-[11px] font-bold tracking-[3px] uppercase mb-6 text-zinc-400">
            Frontend Architecture Focus
          </div>

          <div className="flex flex-col gap-4 w-full">
            {FRONTEND_FOCUS.map((item, idx) => (
              <div 
                key={idx}
                className="group p-6 rounded-[16px] bg-[rgba(255,255,255,0.01)] border flex items-start gap-5 transition-all duration-300 hover:bg-[rgba(255,255,255,0.02)]"
                style={{ borderColor: 'var(--border)' }}
              >
                {/* Index Number Indicator */}
                <div 
                  className="font-mono text-[12px] font-bold tracking-wider opacity-40 group-hover:opacity-100 transition-opacity duration-300 pt-0.5"
                  style={{ color: 'var(--accent)' }}
                >
                  {item.num}
                </div>

                {/* Content Block */}
                <div className="flex flex-col gap-1.5">
                  <h4 className="text-[15px] font-bold tracking-tight text-white group-hover:text-[var(--accent)] transition-colors duration-300">
                    {item.title}
                  </h4>
                  <p className="text-[13px] leading-[1.7] text-zinc-400">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .reveal-left strong { color: #ffffff; font-weight: 600; }
      `}</style>
    </section>
  )
}