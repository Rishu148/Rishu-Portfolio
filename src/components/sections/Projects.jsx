import { PROJECTS } from '../../data/index.js'
import SectionHeader from '../ui/SectionHeader.jsx'

function FeaturedMockup() {
  return (
    <div className="w-full h-full p-5 flex flex-col gap-4 bg-[var(--bg)]">
      
      {/* Window Top Controls */}
      <div className="flex items-center justify-between border-b border-white/[0.04] pb-3">
        <div className="flex gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#ff5f57]" />
          <div className="w-2 h-2 rounded-full bg-[#febc2e]" />
          <div className="w-2 h-2 rounded-full bg-[#28c840]" />
        </div>
        {/* Sleek Live Indicator using your Accent Color */}
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
          <span className="text-[9px] tracking-[1px] uppercase text-[var(--muted2)] font-mono">Live</span>
        </div>
      </div>
      
      {/* Main Structural Layout Grid */}
      <div className="flex-1 grid grid-cols-2 gap-3">
        
        {/* Left Card Placeholder */}
        <div
          className="rounded-xl p-3.5 flex flex-col justify-between bg-[rgba(255,255,255,0.02)] border"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="h-1.5 rounded w-12 bg-[rgba(255,255,255,0.1)]" />
          <div className="space-y-1.5">
            <div className="h-1 rounded w-full bg-[rgba(255,255,255,0.04)]" />
            <div className="h-1 rounded w-[75%] bg-[rgba(255,255,255,0.04)]" />
          </div>
        </div>

        {/* Right Card Placeholder */}
        <div
          className="rounded-xl p-3.5 flex flex-col justify-between bg-[rgba(255,255,255,0.02)] border"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="h-1.5 rounded w-8 bg-[rgba(255,255,255,0.1)]" />
          <div className="h-6 w-6 rounded-lg bg-[rgba(200,255,0,0.08)] border border-[rgba(200,255,0,0.15)] flex items-center justify-center">
            <span className="text-[10px]" style={{ color: 'var(--accent)' }}>✓</span>
          </div>
        </div>
        
        {/* Bottom Full-Width Structural Analytics Row */}
        <div
          className="col-span-2 rounded-xl p-4 bg-[rgba(255,255,255,0.02)] border flex flex-col justify-between gap-4"
          style={{ borderColor: 'var(--border)' }}
        >
          {/* Top header line inside grid */}
          <div className="h-1.5 rounded w-[30%] bg-[rgba(255,255,255,0.08)]" />
          
          {/* Minimalist Data Bars (Accent Safe & Enhanced) */}
          <div className="flex items-end gap-1.5 h-10 w-full pt-2">
            {[35, 55, 40, 75, 50, 95, 60].map((h, i) => (
              <div
                key={i}
                className="flex-grow rounded-sm transition-all duration-300"
                style={{
                  height: `${h}%`,
                  // Keeps your accent color highlights intact on the active data points
                  background: i === 5 
                    ? 'var(--accent)' 
                    : i === 3 
                    ? 'rgba(200,255,0,0.4)' 
                    : 'rgba(255,255,255,0.05)',
                  boxShadow: i === 5 ? '0 0 12px rgba(200,255,0,0.2)' : 'none'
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
      className={`reveal group rounded-[18px] overflow-hidden cursor-default md:cursor-none transition-all duration-500 bg-[var(--surface)] border hover:border-[rgba(200,255,0,0.25)] hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)] ${
        isFeatured ? 'col-span-1 lg:col-span-2 grid grid-cols-1 md:grid-cols-[1.2fr_1fr] lg:grid-cols-[1.4fr_1fr]' : 'col-span-1'
      }`}
      style={{
        borderColor: 'var(--border)',
        transitionDelay: `${delay}s`,
      }}
    >
      {/* Image / Canvas Area */}
      <div
        className={`relative overflow-hidden flex items-center justify-center bg-gradient-to-br from-[#0f0f0f] to-[#1a1a1a] ${
          isFeatured ? 'min-h-[260px] sm:min-h-[300px] md:min-h-full' : 'aspect-video'
        }`}
      >
        {isFeatured ? (
          <FeaturedMockup />
        ) : (
          <div className="p-6 w-full h-full flex items-center justify-center">
            <div
              className="font-display text-6xl sm:text-7xl animate-[floatY_4s_ease-in-out_infinite]"
              style={{ color: `${project.accent}20` }}
            >
              {project.id}
            </div>
          </div>
        )}
        {/* Glow Overlay on Card Hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: `linear-gradient(135deg, ${project.accent}08, transparent)` }}
        />
      </div>

      {/* Content Area */}
      <div className="p-6 sm:p-7 flex flex-col justify-between h-full">
        <div>
          <div className="font-display text-[11px] tracking-[3px] uppercase mb-2.5 text-[var(--muted)]">
            {project.id} {isFeatured && <span style={{ color: 'var(--accent)' }}>/ Featured</span>}
          </div>
          <h3
            className="font-syne font-bold leading-[1.2] mb-2.5 text-[var(--text)] transition-colors duration-300"
            style={{ fontSize: isFeatured ? 'clamp(20px, 4vw, 25px)' : '20px' }}
          >
            {project.title}
          </h3>
          <p className="text-[13px] leading-[1.75] mb-5 text-[var(--muted)]">
            {project.desc}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[9px] tracking-[2px] uppercase px-2.5 py-1 rounded border text-[var(--muted)] bg-[rgba(255,255,255,0.01)]"
                style={{ borderColor: 'var(--border)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="flex gap-5 mt-auto">
          {[
            { label: 'Live Demo', href: project.demo },
            { label: 'GitHub',   href: project.github },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[10px] tracking-[2px] uppercase no-underline text-[var(--muted2)] hover:text-[var(--accent)] transition-colors duration-300 cursor-default md:cursor-none"
            >
              {link.label}
              <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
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
      className="relative overflow-hidden border-b px-6 py-16 sm:px-12 md:px-16 lg:px-20 lg:py-28"
      style={{ borderColor: 'var(--border)' }}
    >
      {/* Decorative Blob */}
      <div
        className="absolute rounded-full blur-[80px] pointer-events-none animate-[blobDrift2_22s_ease-in-out_infinite_alternate]"
        style={{
          width: 450,
          height: 450,
          background: 'radial-gradient(circle,rgba(200,255,0,0.08),transparent 70%)',
          bottom: -100,
          right: -50,
          opacity: 0.1,
        }}
      />

      <SectionHeader tag="Selected Work" ghost="THINGS I" highlight="HAVE BUILT." />

      {/* Grid Matrix: 1 Column on Mobile/Tablet, 2 Columns on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 max-w-[1400px] mx-auto mt-10 lg:mt-16">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={i * 0.1} />
        ))}
      </div>
    </section>
  )
}