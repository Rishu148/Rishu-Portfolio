import { SKILLS, STACK, STACK_ICONS, SKILL_STATS } from '../../data/index.js'
import SectionHeader from '../ui/SectionHeader.jsx'
import useSkillBars  from '../../hooks/useSkillBars.js'

export default function Skills() {
  useSkillBars()

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-b px-6 py-16 sm:px-12 md:px-16 lg:px-20 lg:py-28 bg-[#0a0a0a]"
      style={{ borderColor: 'var(--border)' }}
    >
      {/* Ambient blob */}
      <div
        className="absolute rounded-full blur-[80px] pointer-events-none animate-[blobDrift1_18s_ease-in-out_infinite_alternate]"
        style={{
          width: 480, height: 480,
          background: 'radial-gradient(circle,rgba(200,255,0,0.08),transparent 70%)',
          bottom: -80, left: -80, opacity: 0.1,
        }}
      />

      <SectionHeader tag="Skills &amp; Stack" ghost="WHAT I" highlight="WORK WITH." />

      {/* Main Grid Layout - 1 Column on Mobile/Tablet, 2 Columns on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 max-w-[1400px] mx-auto mb-12 mt-10 lg:mt-16">
        
        {/* Left Side: Skill bars */}
        <div className="reveal-left flex flex-col justify-center">
          <div className="text-[10px] tracking-[3px] uppercase mb-7" style={{ color: 'var(--muted)' }}>
            Core Competencies
          </div>
          <div className="flex flex-col gap-6" id="skillBarsContainer">
            {SKILLS.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between items-center mb-2">
                  <span
                    className="text-[12px] tracking-[1px] uppercase"
                    style={{ color: 'rgba(255,255,255,0.65)' }}
                  >
                    {skill.name}
                  </span>
                  <span
                    className="font-display text-[24px] leading-none"
                    style={{ color: 'var(--accent)' }}
                  >
                    {skill.pct}%
                  </span>
                </div>
                <div
                  className="h-[2px] rounded overflow-hidden"
                  style={{ background: 'var(--border)' }}
                >
                  <div
                    className="skill-fill h-full"
                    style={{ '--target-width': `${skill.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Tech stack grid - 1 Column on tiny mobile, 2 on sm+ */}
        <div className="reveal-right">
          <div className="text-[10px] tracking-[3px] uppercase mb-7" style={{ color: 'var(--muted)' }}>
            Technologies
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {STACK.map((tech) => (
              <div
                key={tech}
                className="flex items-center justify-between px-4 py-4 rounded-[10px] cursor-default md:cursor-none transition-all duration-200 bg-[var(--surface)] border"
                style={{ borderColor: 'var(--border)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(200,255,0,0.28)'
                  e.currentTarget.style.background  = 'rgba(200,255,0,0.03)'
                  if (window.innerWidth > 768) {
                    e.currentTarget.style.transform   = 'translateY(-2px)'
                  }
                  const label = e.currentTarget.querySelector('.tech-label')
                  if (label) label.style.color = 'var(--accent)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.background  = 'var(--surface)'
                  e.currentTarget.style.transform    = ''
                  const label = e.currentTarget.querySelector('.tech-label')
                  if (label) label.style.color = 'rgba(255,255,255,0.55)'
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className="w-1 h-1 rounded-full flex-shrink-0"
                    style={{ background: 'var(--accent)' }}
                  />
                  <span
                    className="tech-label text-[12px] tracking-[1px] uppercase font-bold transition-colors duration-200 truncate"
                    style={{ color: 'rgba(255,255,255,0.55)' }}
                  >
                    {tech}
                  </span>
                </div>
                <span className="text-[18px] flex-shrink-0">{STACK_ICONS[tech] || '●'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Strip - Responsive matrix: 1 col on mobile, 2 cols on tablet, 4 cols on desktop */}
      <div
        className="reveal rounded-[14px] p-6 sm:p-7 max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-6 lg:gap-y-0"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
        }}
      >
        {SKILL_STATS.map((s, i) => (
          <div
            key={s.label}
            className="text-center px-4 md:px-6 flex flex-col justify-center items-center"
            style={{ 
              borderRight: (window.innerWidth > 1024 && i < SKILL_STATS.length - 1) ? '1px solid var(--border)' : 'none' 
            }}
          >
            <div className="font-display text-[36px] sm:text-[40px] leading-none mb-1.5" style={{ color: 'var(--accent)' }}>
              {s.value}
            </div>
            <div
              className="text-[10px] tracking-[2px] uppercase text-center"
              style={{ color: 'var(--muted)' }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}