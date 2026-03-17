// ─── Projects.jsx ──────────────────────────────────────────────────────────
import { PROJECTS } from '../../data/index.js'
import SectionHeader from '../ui/SectionHeader.jsx'

function FeaturedMockup() {
  return (
    <div className="w-full h-full p-6 flex flex-col gap-3">
      <div className="flex gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#febc2e' }} />
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#28c840' }} />
      </div>
      <div className="h-2 rounded" style={{ background: 'rgba(200,255,0,0.15)', width: '60%' }} />
      <div className="flex-1 grid grid-cols-2 gap-2 mt-2">
        {[
          { accent: 'rgba(200,255,0,0.25)', w: '70%' },
          { accent: 'rgba(123,97,255,0.35)', w: '55%' },
        ].map((c, i) => (
          <div
            key={i}
            className="rounded-lg p-3 flex flex-col gap-1"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)' }}
          >
            <div className="h-1.5 rounded" style={{ background: c.accent, width: c.w }} />
            <div className="h-1 rounded" style={{ background: 'rgba(255,255,255,0.06)' }} />
            <div className="h-1 rounded" style={{ background: 'rgba(255,255,255,0.06)', width: '80%' }} />
          </div>
        ))}
        <div
          className="col-span-2 rounded-lg p-3"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)' }}
        >
          <div className="flex justify-between items-center mb-2">
            <div className="h-1.5 rounded" style={{ background: 'rgba(200,255,0,0.2)', width: '40%' }} />
            <span
              className="font-display text-xl"
              style={{ color: 'var(--accent)', animation: 'glowPulse 2s infinite' }}
            >
              +12.4%
            </span>
          </div>
          <div className="flex items-end gap-1" style={{ height: 32 }}>
            {[40, 60, 45, 80, 55, 100].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-sm"
                style={{
                  height: `${h}%`,
                  background: i === 5 ? 'rgba(200,255,0,0.55)' : 'rgba(200,255,0,0.15)',
                  animation: i === 5 ? 'glowPulse 1.5s infinite' : 'none',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project, delay = 0 }) {
  const isFeatured = project.featured

  return (
    <div
      className={`reveal group rounded-[18px] overflow-hidden cursor-none transition-all duration-300 ${
        isFeatured ? 'col-span-2 grid' : ''
      }`}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        transitionDelay: `${delay}s`,
        ...(isFeatured ? { gridTemplateColumns: '1.4fr 1fr' } : {}),
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(200,255,0,0.25)'
        e.currentTarget.style.transform = 'translateY(-6px)'
        e.currentTarget.style.boxShadow = '0 24px 60px rgba(0,0,0,0.5)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.transform = ''
        e.currentTarget.style.boxShadow = ''
      }}
    >
      {/* Image area */}
      <div
        className="relative overflow-hidden flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg,#0f0f0f,#1a1a1a)',
          aspectRatio: isFeatured ? 'unset' : '16/9',
          minHeight: isFeatured ? 300 : 'auto',
        }}
      >
        {isFeatured ? (
          <FeaturedMockup />
        ) : (
          <div className="p-6 w-full h-full flex items-center justify-center">
            <div
              className="font-display text-7xl"
              style={{ color: `${project.accent}20`, animation: 'floatY 4s ease-in-out infinite' }}
            >
              {project.id}
            </div>
          </div>
        )}
        {/* Hover overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: `linear-gradient(135deg, ${project.accent}08, transparent)` }}
        />
      </div>

      {/* Content */}
      <div
        className="p-7 flex flex-col"
        style={{ justifyContent: isFeatured ? 'center' : 'flex-start' }}
      >
        <div
          className="font-display text-[13px] tracking-[3px] mb-3"
          style={{ color: 'var(--muted)' }}
        >
          {project.id} {project.featured ? '/ Featured' : ''}
        </div>
        <h3
          className="font-syne font-bold leading-[1.2] mb-2.5 transition-colors duration-200"
          style={{
            fontSize: isFeatured ? 26 : 20,
            color: 'var(--text)',
          }}
        >
          {project.title}
        </h3>
        <p
          className="text-[13px] leading-[1.75] mb-5"
          style={{ color: 'var(--muted)' }}
        >
          {project.desc}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[9px] tracking-[2px] uppercase px-2.5 py-1 rounded"
              style={{ border: '1px solid var(--border)', color: 'var(--muted)' }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4">
          {[
            { label: 'Live Demo', href: project.demo },
            { label: 'GitHub',   href: project.github },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center gap-1.5 text-[10px] tracking-[2px] uppercase no-underline cursor-none transition-colors duration-200"
              style={{ color: 'var(--muted2)' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent)' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--muted2)' }}
            >
              {link.label}
              <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b"
      style={{ padding: '120px 80px', borderColor: 'var(--border)' }}
    >
      <div
        className="absolute rounded-full blur-[80px] pointer-events-none"
        style={{
          width: 450, height: 450,
          background: 'radial-gradient(circle,rgba(200,255,0,0.08),transparent 70%)',
          bottom: -100, right: -50, opacity: 0.1,
          animation: 'blobDrift2 22s ease-in-out infinite alternate',
        }}
      />

      <SectionHeader tag="Selected Work" ghost="THINGS I" highlight="HAVE BUILT." />

      <div
        className="projects-grid"
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}
      >
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={i * 0.1} />
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          #projects { padding: 80px 24px !important; }
          .projects-grid { grid-template-columns: 1fr !important; }
          .projects-grid > div[style*="col-span"] { grid-column: span 1 !important; display: block !important; }
        }
      `}</style>
    </section>
  )
}
