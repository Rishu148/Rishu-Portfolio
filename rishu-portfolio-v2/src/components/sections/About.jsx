// ─── About.jsx ─────────────────────────────────────────────────────────────
import { ABOUT_BIO, TRAITS, TIMELINE } from '../../data/index.js'
import SectionHeader from '../ui/SectionHeader.jsx'

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b"
      style={{ padding: '120px 80px', borderColor: 'var(--border)' }}
    >
      {/* Ambient blob */}
      <div
        className="absolute rounded-full blur-[80px] pointer-events-none"
        style={{
          width: 500, height: 500,
          background: 'radial-gradient(circle,rgba(123,97,255,0.1),transparent 70%)',
          top: -100, right: -100, opacity: 0.08,
          animation: 'blobDrift3 14s ease-in-out infinite alternate',
        }}
      />

      <SectionHeader tag="About Me" ghost="THE HUMAN" plain=" BEHIND " highlight="CODE." />

      <div
        className="about-grid"
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}
      >
        {/* Left — Bio + Traits */}
        <div className="reveal-left">
          <div className="mb-10">
            {ABOUT_BIO.map((para, i) => (
              <p
                key={i}
                className="text-[14px] font-light leading-[1.85] mb-4"
                style={{ color: 'var(--muted)' }}
                dangerouslySetInnerHTML={{ __html: para }}
              />
            ))}
          </div>

          {/* Trait cards 2x2 */}
          <div className="grid grid-cols-2 gap-3">
            {TRAITS.map((trait) => (
              <div
                key={trait.title}
                className="rounded-[14px] p-5 cursor-none transition-all duration-200"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(200,255,0,0.22)'
                  e.currentTarget.style.background = 'rgba(200,255,0,0.03)'
                  e.currentTarget.style.transform = 'translateY(-3px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.background = 'var(--surface)'
                  e.currentTarget.style.transform = ''
                }}
              >
                <div className="text-[22px] mb-2.5">{trait.icon}</div>
                <div
                  className="text-[10px] tracking-[2px] uppercase font-medium mb-1.5"
                  style={{ color: 'var(--text)' }}
                >
                  {trait.title}
                </div>
                <div className="text-[12px] leading-[1.6]" style={{ color: 'var(--muted)' }}>
                  {trait.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Timeline */}
        <div className="reveal-right relative">
          <div
            className="text-[10px] tracking-[3px] uppercase mb-8"
            style={{ color: 'var(--muted)' }}
          >
            Journey
          </div>

          <div className="relative pl-8">
            {/* Vertical line */}
            <div
              className="absolute left-1 top-0 bottom-0 w-px"
              style={{
                background: 'linear-gradient(to bottom, transparent, var(--accent), transparent)',
              }}
            />

            {TIMELINE.map((item, i) => (
              <div
                key={i}
                className="relative"
                style={{ marginBottom: i < TIMELINE.length - 1 ? 44 : 0 }}
              >
                {/* Dot */}
                <div
                  className="absolute -left-8 w-[9px] h-[9px] rounded-full cursor-none transition-all duration-200"
                  style={{
                    top: 6,
                    border: '1px solid var(--accent)',
                    background: 'var(--bg)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--accent)'
                    e.currentTarget.style.transform = 'scale(1.3)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--bg)'
                    e.currentTarget.style.transform = ''
                  }}
                />

                <div
                  className="text-[10px] tracking-[2.5px] uppercase mb-1.5"
                  style={{ color: 'var(--accent)' }}
                >
                  {item.period}
                </div>
                <div
                  className="font-syne text-[22px] font-bold leading-[1.1] mb-1"
                  style={{ color: 'var(--text)' }}
                >
                  {item.role}
                </div>
                <div
                  className="text-[10px] tracking-[2px] uppercase mb-2"
                  style={{ color: 'var(--muted)' }}
                >
                  {item.company}
                </div>
                <p className="text-[13px] font-light leading-[1.7]" style={{ color: 'var(--muted)' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .about-grid strong { color: rgba(255,255,255,0.7); font-weight: 500; }
        @media (max-width: 768px) {
          #about { padding: 80px 24px !important; }
          .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  )
}
