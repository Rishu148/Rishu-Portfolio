// ─── Skills.jsx ────────────────────────────────────────────────────────────
import { SKILLS, STACK, STACK_ICONS, SKILL_STATS } from '../../data/index.js'
import SectionHeader from '../ui/SectionHeader.jsx'
import useSkillBars  from '../../hooks/useSkillBars.js'

export default function Skills() {
  useSkillBars()

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-b"
      style={{ padding: '120px 80px', borderColor: 'var(--border)' }}
    >
      <div
        className="absolute rounded-full blur-[80px] pointer-events-none"
        style={{
          width: 480, height: 480,
          background: 'radial-gradient(circle,rgba(200,255,0,0.08),transparent 70%)',
          bottom: -80, left: -80, opacity: 0.1,
          animation: 'blobDrift1 18s ease-in-out infinite alternate',
        }}
      />

      <SectionHeader tag="Skills &amp; Stack" ghost="WHAT I" highlight="WORK WITH." />

      {/* 2-col grid */}
      <div
        className="skills-grid mb-10"
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}
      >
        {/* Skill bars */}
        <div className="reveal-left">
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
                    className="skill-fill"
                    style={{ '--target-width': `${skill.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tech stack grid */}
        <div className="reveal-right">
          <div className="text-[10px] tracking-[3px] uppercase mb-7" style={{ color: 'var(--muted)' }}>
            Technologies
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {STACK.map((tech) => (
              <div
                key={tech}
                className="flex items-center justify-between px-4 py-4 rounded-[10px] cursor-none transition-all duration-200"
                style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(200,255,0,0.28)'
                  e.currentTarget.style.background  = 'rgba(200,255,0,0.03)'
                  e.currentTarget.style.transform    = 'translateY(-2px)'
                  e.currentTarget.querySelector('.tech-label').style.color = 'var(--accent)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.background  = 'var(--surface)'
                  e.currentTarget.style.transform    = ''
                  e.currentTarget.querySelector('.tech-label').style.color = 'rgba(255,255,255,0.55)'
                }}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-1 h-1 rounded-full flex-shrink-0"
                    style={{ background: 'var(--accent)' }}
                  />
                  <span
                    className="tech-label text-[12px] tracking-[1px] uppercase font-bold transition-colors duration-200"
                    style={{ color: 'rgba(255,255,255,0.55)' }}
                  >
                    {tech}
                  </span>
                </div>
                <span className="text-[18px]">{STACK_ICONS[tech] || '●'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div
        className="reveal rounded-[14px] p-7"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
        }}
      >
        {SKILL_STATS.map((s, i) => (
          <div
            key={s.label}
            className="text-center px-6"
            style={{ borderRight: i < SKILL_STATS.length - 1 ? '1px solid var(--border)' : 'none' }}
          >
            <div className="font-display text-[40px] leading-none" style={{ color: 'var(--accent)' }}>
              {s.value}
            </div>
            <div
              className="text-[10px] tracking-[2px] uppercase mt-1.5"
              style={{ color: 'var(--muted)' }}
            >
              {s.label}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          #skills { padding: 80px 24px !important; }
          .skills-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          #skills [style*="repeat(4"] { grid-template-columns: repeat(2,1fr) !important; }
        }
      `}</style>
    </section>
  )
}
